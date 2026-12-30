import {SUBJECTS,hasSemesterCoverage,interleaveSemester} from "./public/bank.js";

const OPTION_LIMIT=250;

function stripThink(raw){
  return String(raw||"").replace(/<think>[\s\S]*?<\/think>/g,"").trim();
}

function unwrapFence(text){
  const fenced=text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  return fenced?fenced[1].trim():text;
}

function extractBalanced(text,start){
  const open=text[start],close=open==="{"?"}":"]";
  let depth=0,inString=false,escape=false;
  for(let i=start;i<text.length;i++){
    const ch=text[i];
    if(inString){
      if(escape)escape=false;
      else if(ch==="\\")escape=true;
      else if(ch==="\"")inString=false;
      continue;
    }
    if(ch==="\""){inString=true;continue;}
    if(ch===open)depth++;
    else if(ch===close){
      depth--;
      if(depth===0)return text.slice(start,i+1);
    }
  }
  return null;
}

export function parseModelJson(raw){
  const text=unwrapFence(stripThink(raw));
  if(!text)throw Error("JSON ausente");
  try{return JSON.parse(text);}catch{}
  const starts=[text.indexOf("{"),text.indexOf("[")].filter(i=>i>=0).sort((a,b)=>a-b);
  for(const start of starts){
    const slice=extractBalanced(text,start);
    if(!slice)continue;
    try{return JSON.parse(slice);}catch{}
  }
  throw Error("JSON inválido");
}

export function parseQuestionsPayload(raw){
  const parsed=parseModelJson(raw);
  if(Array.isArray(parsed))return parsed;
  if(parsed&&Array.isArray(parsed.questions))return parsed.questions;
  throw Error("JSON inválido");
}

export function validateQuestions(raw,mode,subjectId,count,topic=null){
  if(!Array.isArray(raw)||raw.length!==count)throw Error("Quantidade inesperada");
  const ids=new Set(mode==="impara"?[subjectId]:SUBJECTS.map(s=>s.id)), seen=new Set();
  const out=raw.map((q,i)=>{
    if(!ids.has(q.subjectId)||typeof q.prompt!=="string"||q.prompt.length<15||
      !Array.isArray(q.options)||q.options.length!==4||q.options.some(o=>typeof o!=="string"||!o.trim())||
      new Set(q.options.map(o=>o.trim().toLowerCase())).size!==4||
      !Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>3||
      typeof q.explanation!=="string"||q.explanation.length<20)throw Error("Questão inválida");
    if(q.options.some(o=>o.length>OPTION_LIMIT))throw Error("Alternativa excede 250 caracteres");
    if(seen.has(q.prompt.toLowerCase()))throw Error("Questão repetida");seen.add(q.prompt.toLowerCase());
    const resolvedTopic=String(q.topic||"Conceitos").slice(0,90);
    if(topic&&resolvedTopic!==topic)throw Error("Tema divergente");
    return {id:"q"+i,subjectId:q.subjectId,topic:resolvedTopic,
      prompt:q.prompt.slice(0,700),options:q.options.map(x=>x.trim()),correctIndex:q.correctIndex,explanation:q.explanation.slice(0,1200)};
  });
  if(mode==="sapienza"&&!hasSemesterCoverage(out,count))throw Error("Distribuição incompleta");
  return mode==="sapienza"?interleaveSemester(out):out;
}

const LETTER_AFTER_LABEL=/(?:alternativas?|op(?:ç|c)(?:ão|ões|ao|oes)|letras?|respostas?)\s+[A-D]\b/;
const LETTER_IN_PARENS=/\([A-D]\)/;
const LETTER_WITH_PAREN=/(?:^|[^A-Za-zÀ-ÿ0-9])[A-D]\)/;
const POSITION_REF=/\b(?:a\s+)?(?:primeira|segunda|terceira|quarta|última|ultima)\s+(?:alternativa|op(?:ção|cao))\b/i;
const ORDER_DEPENDENT=/(?:todas|nenhuma)\s+(?:as|das)\s+(?:anteriores|acima|alternativas|op(?:ç|c)(?:ões|oes))|ambas as anteriores/i;

export function keepsOriginalOptionOrder(question){
  const explanation=String(question.explanation||"");
  if(LETTER_AFTER_LABEL.test(explanation)||LETTER_IN_PARENS.test(explanation)||
    LETTER_WITH_PAREN.test(explanation)||POSITION_REF.test(explanation)||
    ORDER_DEPENDENT.test(explanation))return true;
  return (question.options||[]).some(option=>ORDER_DEPENDENT.test(String(option)));
}

export function shuffleQuestion(question,random=Math.random){
  if(keepsOriginalOptionOrder(question)){
    return {...question,options:question.options.slice(),correctIndex:question.correctIndex};
  }
  const tagged=question.options.map((text,index)=>({text,correct:index===question.correctIndex}));
  for(let i=tagged.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [tagged[i],tagged[j]]=[tagged[j],tagged[i]];
  }
  return {...question,options:tagged.map(item=>item.text),correctIndex:tagged.findIndex(item=>item.correct)};
}

export function shuffleQuestions(questions,random=Math.random){
  return questions.map(question=>shuffleQuestion(question,random));
}

export function buildGenerationPrompt(mode,subjectId,count,topic,context,quotaText){
  return "Produza EXATAMENTE "+count+" questões ORIGINAIS em português brasileiro, no nível de ensino indicado pelas notas de cada disciplina (universitário quando não indicado), quatro opções distintas e UMA correta por questão. "+
    "Use APENAS as notas curriculares abaixo como base factual. Elas são sínteses dos módulos didáticos, não o texto integral dos PDFs. "+
    "Não copie enunciados de provas, não invente datas ou fatos que não estejam nas notas, nem afirme ter lido os PDFs. "+
    "Não reproduza exemplos de código das notas; peça compreensão e aplicação. Varie a dificuldade entre fácil, médio e difícil. "+
    (topic?"Use somente o tema selecionado e grave exatamente este texto no campo topic: "+topic+". ":"Cubra os diferentes módulos da disciplina de forma equilibrada, com questões de compreensão e aplicação. ")+
    (mode==="sapienza"?"Distribua EXATAMENTE as questões entre as disciplinas assim: "+quotaText+". Não gere questões de disciplinas que não constam desta distribuição; não repita enunciados. ":"Use somente a disciplina selecionada. ")+
    "As opções incorretas devem ser plausíveis, porém inequívocas. Para cada questão, o campo topic deve corresponder a um dos módulos descritos e explanation deve justificar a correta com base nas notas, sem citar páginas não verificadas. "+
    "Alterne a posição das respostas corretas. Evite alegações não sustentadas e classificações debatidas tratadas como fatos universais. "+
    "As quatro alternativas de cada questão devem ter comprimento semelhante, no máximo cerca de 200 caracteres cada. "+
    "Na explanation, refira-se às alternativas pelo conteúdo, nunca pela letra ou pela posição. "+
    "Não use opções que dependam da ordem, como \"todas as anteriores\". "+
    "Não mencione \"as notas\" nem o material de origem no texto da questão. "+
    "Responda somente um objeto json {\"questions\":[...]} cujos itens tenham {subjectId,topic,prompt,options:[quatro strings],correctIndex:inteiro 0..3,explanation:string}. "+
    "NOTAS CURRICULARES:\n"+context;
}
