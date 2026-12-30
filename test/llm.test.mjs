import test from "node:test";
import assert from "node:assert/strict";
import {
  aiEnabled,
  configuredProviders,
  completeWithFallback,
  GENERATE_ATTEMPT_MS,
  GENERATE_BUDGET_MS
} from "../llm.mjs";
import {
  buildGenerationPrompt,
  parseModelJson,
  parseQuestionsPayload,
  shuffleQuestion,
  validateQuestions
} from "../questions.mjs";

const validQuestion=(overrides={})=>({
  subjectId:"redes",
  topic:"Conceitos",
  prompt:"Qual camada do modelo OSI trata do roteamento entre redes distintas?",
  options:["Enlace","Rede","Transporte","Aplicação"],
  correctIndex:1,
  explanation:"A camada de rede é responsável pelo roteamento de pacotes entre redes distintas.",
  ...overrides
});

const questionsJson=(count=5,overrides={})=>JSON.stringify({
  questions:Array.from({length:count},(_,i)=>validQuestion({
    prompt:"Questão original número "+(i+1)+" sobre redes de computadores e roteamento.",
    ...overrides
  }))
});

function chatResponse(content,{status=200}={}){
  return {
    ok:status>=200&&status<300,
    status,
    json:async()=>({choices:[{message:{content}}]}),
    text:async()=>JSON.stringify({choices:[{message:{content}}]})
  };
}

function env(extra={}){
  return {
    AI_ENABLED:"true",
    LLM_PROVIDERS:"deepseek,nvidia",
    DEEPSEEK_API_KEY:"ds-key",
    NVIDIA_API_KEY:"nv-key",
    ...extra
  };
}

test("a cadeia chama DeepSeek antes da NVIDIA",async()=>{
  const urls=[];
  const fetchImpl=async(url)=>{
    urls.push(String(url));
    if(String(url).includes("deepseek"))return chatResponse("isto não é json");
    return chatResponse(questionsJson());
  };
  const result=await completeWithFallback({
    env:env(),
    fetchImpl,
    budgetMs:GENERATE_BUDGET_MS,
    attemptTimeoutMs:GENERATE_ATTEMPT_MS,
    request:{messages:[{role:"user",content:"json"}],maxTokens:7500,temperature:0.6,json:true},
    parse:content=>parseQuestionsPayload(content)
  });
  assert.equal(result.provider,"nvidia");
  assert.ok(urls[0].includes("deepseek"));
  assert.ok(urls.some(u=>u.includes("nvidia")));
  assert.ok(urls.findIndex(u=>u.includes("deepseek"))<urls.findIndex(u=>u.includes("nvidia")));
});

test("JSON inválido dispara uma nova tentativa no mesmo provedor",async()=>{
  let deepseekCalls=0;
  const fetchImpl=async(url)=>{
    if(String(url).includes("deepseek")){
      deepseekCalls++;
      if(deepseekCalls===1)return chatResponse("{quebrado");
      return chatResponse(questionsJson());
    }
    throw Error("NVIDIA não deveria ser chamada");
  };
  const result=await completeWithFallback({
    env:env(),
    fetchImpl,
    budgetMs:GENERATE_BUDGET_MS,
    attemptTimeoutMs:GENERATE_ATTEMPT_MS,
    request:{messages:[{role:"user",content:"json"}],maxTokens:7500,temperature:0.6,json:true},
    parse:content=>parseQuestionsPayload(content)
  });
  assert.equal(result.provider,"deepseek");
  assert.equal(deepseekCalls,2);
  assert.equal(result.value.length,5);
});

test("provedor sem chave é pulado",async()=>{
  const urls=[];
  const fetchImpl=async(url)=>{
    urls.push(String(url));
    return chatResponse(questionsJson());
  };
  const providers=configuredProviders(env({DEEPSEEK_API_KEY:""}));
  assert.deepEqual(providers.map(p=>p.id),["nvidia"]);
  const result=await completeWithFallback({
    env:env({DEEPSEEK_API_KEY:""}),
    fetchImpl,
    budgetMs:GENERATE_BUDGET_MS,
    attemptTimeoutMs:GENERATE_ATTEMPT_MS,
    request:{messages:[{role:"user",content:"json"}],maxTokens:7500,temperature:0.6,json:true},
    parse:content=>parseQuestionsPayload(content)
  });
  assert.equal(result.provider,"nvidia");
  assert.equal(urls.length,1);
  assert.match(urls[0],/nvidia/);
});

test("AI_ENABLED=false não chama nenhum provedor",async()=>{
  let calls=0;
  assert.equal(aiEnabled({AI_ENABLED:"false"}),false);
  assert.equal(aiEnabled({}),true);
  await assert.rejects(()=>completeWithFallback({
    env:env({AI_ENABLED:"false"}),
    fetchImpl:async()=>{calls++;return chatResponse(questionsJson());},
    budgetMs:GENERATE_BUDGET_MS,
    attemptTimeoutMs:GENERATE_ATTEMPT_MS,
    request:{messages:[{role:"user",content:"json"}],maxTokens:7500,temperature:0.6,json:true},
    parse:content=>parseQuestionsPayload(content)
  }),/desativada|disabled|AI_ENABLED/i);
  assert.equal(calls,0);
});

test("embaralhar alternativas remapeia correctIndex",()=>{
  const original=validQuestion({correctIndex:2,options:["alfa","bravo","charlie","delta"]});
  const shuffled=shuffleQuestion(original,()=>0);
  assert.equal(shuffled.options[shuffled.correctIndex],original.options[original.correctIndex]);
  assert.deepEqual([...shuffled.options].sort(),[...original.options].sort());
  assert.notEqual(shuffled.correctIndex,original.correctIndex);
  assert.equal(original.correctIndex,2);
});

test("alternativa acima de 250 caracteres é rejeitada, sem truncar",()=>{
  const long="x".repeat(251);
  const raw=[validQuestion({options:["curta","também curta","ainda ok",long]})];
  assert.throws(()=>validateQuestions(raw,"impara","redes",1),/250|longa|excede/i);
  const accepted=validateQuestions([validQuestion()],"impara","redes",1);
  assert.equal(accepted[0].options[0],"Enlace");
  assert.equal(accepted[0].options[0].length<=250,true);
});

test("parse aceita objeto com questions, array puro e cerca de código",()=>{
  const objectPayload=parseQuestionsPayload(questionsJson(1));
  assert.equal(objectPayload.length,1);
  const arrayPayload=parseQuestionsPayload(JSON.stringify([validQuestion()]));
  assert.equal(arrayPayload[0].subjectId,"redes");
  const fenced=parseQuestionsPayload("```json\n"+questionsJson(1)+"\n```");
  assert.equal(fenced.length,1);
  const nested=parseModelJson('texto {"summary":"ok","steps":["a"]} fim');
  assert.equal(nested.summary,"ok");
});

test("DeepSeek envia json_object e thinking desligado, sem top_p",async()=>{
  let body;
  const fetchImpl=async(_url,opts)=>{
    body=JSON.parse(opts.body);
    return chatResponse(questionsJson());
  };
  await completeWithFallback({
    env:env({NVIDIA_API_KEY:""}),
    fetchImpl,
    budgetMs:GENERATE_BUDGET_MS,
    attemptTimeoutMs:GENERATE_ATTEMPT_MS,
    request:{messages:[{role:"user",content:"json"}],maxTokens:7500,temperature:0.6,json:true},
    parse:content=>parseQuestionsPayload(content)
  });
  assert.deepEqual(body.response_format,{type:"json_object"});
  assert.deepEqual(body.thinking,{type:"disabled"});
  assert.equal(body.temperature,0.6);
  assert.equal(body.max_tokens,7500);
  assert.equal("top_p" in body,false);
  assert.equal("chat_template_kwargs" in body,false);
});

test("NVIDIA mantém chat_template_kwargs e top_p",async()=>{
  let body;
  const fetchImpl=async(_url,opts)=>{
    body=JSON.parse(opts.body);
    return chatResponse(questionsJson());
  };
  await completeWithFallback({
    env:env({DEEPSEEK_API_KEY:""}),
    fetchImpl,
    budgetMs:GENERATE_BUDGET_MS,
    attemptTimeoutMs:GENERATE_ATTEMPT_MS,
    request:{messages:[{role:"user",content:"json"}],maxTokens:7500,temperature:0.6,json:true},
    parse:content=>parseQuestionsPayload(content)
  });
  assert.equal(body.top_p,0.95);
  assert.deepEqual(body.chat_template_kwargs,{enable_thinking:false});
  assert.equal("thinking" in body,false);
});

test("explicação com letra da alternativa não é embaralhada",()=>{
  const original=validQuestion({
    correctIndex:1,
    options:["alfa","bravo","charlie","delta"],
    explanation:"A alternativa B atende a esses critérios."
  });
  const shuffled=shuffleQuestion(original,()=>0);
  assert.deepEqual(shuffled.options,original.options);
  assert.equal(shuffled.correctIndex,original.correctIndex);
  assert.equal(shuffled.explanation,original.explanation);
});

test("outras referências a letra ou posição também preservam a ordem",()=>{
  const cases=[
    "As alternativas A e C estão incorretas neste item.",
    "A opção C descreve o comportamento esperado.",
    "A letra D não corresponde ao conceito pedido.",
    "A resposta B justifica o encaminhamento correto.",
    "O gabarito correto aparece em (B) neste enunciado.",
    "Marque B) somente depois de ler o comando.",
    "A segunda alternativa apresenta a definição pedida.",
    "A primeira opção resume o mecanismo descrito."
  ];
  for(const explanation of cases){
    const original=validQuestion({correctIndex:2,options:["alfa","bravo","charlie","delta"],explanation});
    const shuffled=shuffleQuestion(original,()=>0);
    assert.deepEqual(shuffled.options,original.options,explanation);
    assert.equal(shuffled.correctIndex,2,explanation);
  }
});

test("opção que depende da ordem também preserva a ordem original",()=>{
  const original=validQuestion({
    correctIndex:3,
    options:["alfa","bravo","charlie","todas as anteriores"],
    explanation:"A combinação das três primeiras afirmações cobre o conceito pedido."
  });
  const shuffled=shuffleQuestion(original,()=>0);
  assert.deepEqual(shuffled.options,original.options);
  assert.equal(shuffled.correctIndex,3);
});

test("artigos e termos técnicos com letras continuam sendo embaralhados",()=>{
  const cases=[
    "A resposta a essa questão depende do conteúdo das alternativas.",
    "A alternativa a ser escolhida descreve o roteamento entre redes.",
    "A linguagem C usa ponteiros para percorrer o tabuleiro do jogo.",
    "A vitamina D não faz parte deste conteúdo de redes de computadores."
  ];
  for(const explanation of cases){
    const original=validQuestion({correctIndex:2,options:["alfa","bravo","charlie","delta"],explanation});
    const shuffled=shuffleQuestion(original,()=>0);
    assert.equal(shuffled.options[shuffled.correctIndex],original.options[original.correctIndex],explanation);
    assert.notEqual(shuffled.correctIndex,original.correctIndex,explanation);
    assert.deepEqual([...shuffled.options].sort(),[...original.options].sort());
  }
});

test("o prompt pede explicação pelo conteúdo, sem letra nem opção de ordem",()=>{
  const prompt=buildGenerationPrompt("impara","redes",5,null,"contexto de teste","");
  assert.match(prompt,/conteúdo/i);
  assert.match(prompt,/letra|posição/i);
  assert.match(prompt,/todas as anteriores/i);
});

test("falhas registram provedor e motivo sem a chave",async()=>{
  const logs=[];
  const fetchImpl=async(url)=>{
    if(String(url).includes("deepseek"))return chatResponse("",{status:500});
    return chatResponse(questionsJson());
  };
  await completeWithFallback({
    env:env(),
    fetchImpl,
    budgetMs:GENERATE_BUDGET_MS,
    attemptTimeoutMs:GENERATE_ATTEMPT_MS,
    request:{messages:[{role:"user",content:"json"}],maxTokens:7500,temperature:0.6,json:true},
    parse:content=>parseQuestionsPayload(content),
    log:(...args)=>logs.push(args.join(" "))
  });
  assert.ok(logs.some(line=>/deepseek/i.test(line)));
  assert.ok(logs.every(line=>!line.includes("ds-key")&&!line.includes("nv-key")));
});
