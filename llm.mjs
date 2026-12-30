export const GENERATE_ATTEMPT_MS=40000;
export const GENERATE_BUDGET_MS=75000;
export const GRADE_ATTEMPT_MS=12000;
export const GRADE_BUDGET_MS=20000;

const NVIDIA_DEFAULT_MODEL="nvidia/nemotron-3.5-lightning-30b-a3b";

function flagEnabled(value,fallback=true){
  if(value===undefined||value===null||String(value).trim()==="")return fallback;
  return !["0","false","off","no"].includes(String(value).trim().toLowerCase());
}

export function aiEnabled(env=process.env){
  return flagEnabled(env.AI_ENABLED,true);
}

function chatUrl(baseUrl){
  const base=String(baseUrl||"").replace(/\/+$/,"");
  if(/\/chat\/completions$/i.test(base))return base;
  return base+"/chat/completions";
}

function catalog(env){
  return {
    deepseek:{
      id:"deepseek",
      apiKey:String(env.DEEPSEEK_API_KEY||"").trim(),
      baseUrl:String(env.DEEPSEEK_BASE_URL||"https://api.deepseek.com").trim(),
      model:String(env.DEEPSEEK_MODEL||"deepseek-flash").trim(),
      apply(body,request){
        if(request.json)body.response_format={type:"json_object"};
        body.thinking={type:"disabled"};
      }
    },
    nvidia:{
      id:"nvidia",
      apiKey:String(env.NVIDIA_API_KEY||"").trim(),
      baseUrl:String(env.NVIDIA_BASE_URL||"https://integrate.api.nvidia.com/v1").trim(),
      model:String(env.NVIDIA_MODEL||NVIDIA_DEFAULT_MODEL).trim(),
      apply(body,request){
        body.top_p=request.topP??0.95;
        body.chat_template_kwargs={enable_thinking:false};
      }
    },
    openai:{
      id:"openai",
      apiKey:String(env.OPENAI_COMPAT_API_KEY||"").trim(),
      baseUrl:String(env.OPENAI_COMPAT_BASE_URL||"").trim(),
      model:String(env.OPENAI_COMPAT_MODEL||"").trim(),
      apply(){}
    }
  };
}

export function configuredProviders(env=process.env){
  const known=catalog(env);
  return String(env.LLM_PROVIDERS||"deepseek,nvidia").split(",")
    .map(id=>id.trim().toLowerCase())
    .filter(Boolean)
    .map(id=>known[id])
    .filter(provider=>provider&&provider.apiKey&&provider.baseUrl&&provider.model);
}

export function primaryModel(env=process.env){
  return configuredProviders(env)[0]?.model||env.NVIDIA_MODEL||NVIDIA_DEFAULT_MODEL;
}

function retryableStatus(status){
  return status===429||status>=500;
}

function reasonOf(error){
  if(!error)return "erro desconhecido";
  if(error.name==="AbortError"||error.name==="TimeoutError")return "timeout";
  return String(error.message||error);
}

async function readContent(response){
  const data=await response.json();
  return String(data.choices?.[0]?.message?.content||"").replace(/<think>[\s\S]*?<\/think>/g,"");
}

async function callProvider(provider,request,timeoutMs,fetchImpl){
  const body={
    model:provider.model,
    messages:request.messages,
    stream:false,
    temperature:request.temperature,
    max_tokens:request.maxTokens
  };
  provider.apply(body,request);
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),timeoutMs);
  try{
    const response=await fetchImpl(chatUrl(provider.baseUrl),{
      method:"POST",
      signal:controller.signal,
      headers:{Authorization:"Bearer "+provider.apiKey,"content-type":"application/json"},
      body:JSON.stringify(body)
    });
    if(!response.ok){
      const error=Error("HTTP "+response.status);
      error.retryable=retryableStatus(response.status);
      throw error;
    }
    let content;
    try{content=await readContent(response);}
    catch{
      const error=Error("JSON inválido");
      error.retryable=true;
      throw error;
    }
    if(!content.trim()){
      const error=Error("resposta vazia");
      error.retryable=true;
      throw error;
    }
    return content;
  }catch(error){
    if(error.retryable===undefined){
      error.retryable=false;
    }
    throw error;
  }finally{
    clearTimeout(timer);
  }
}

export async function completeWithFallback({
  env=process.env,
  fetchImpl=fetch,
  budgetMs=GENERATE_BUDGET_MS,
  attemptTimeoutMs=GENERATE_ATTEMPT_MS,
  request,
  parse,
  log=(...args)=>console.error(...args)
}={}){
  if(!aiEnabled(env))throw Error("IA desativada");
  const providers=configuredProviders(env);
  if(!providers.length)throw Error("Nenhum provedor configurado");
  const deadline=Date.now()+budgetMs;
  let lastError=Error("IA indisponível");
  for(const provider of providers){
    for(let attempt=0;attempt<2;attempt++){
      const remaining=deadline-Date.now();
      if(remaining<=0){
        log("LLM "+provider.id+": orçamento esgotado");
        throw lastError;
      }
      try{
        const content=await callProvider(provider,request,Math.min(attemptTimeoutMs,remaining),fetchImpl);
        try{
          const value=parse(content);
          return {value,provider:provider.id,model:provider.model};
        }catch(parseError){
          parseError.retryable=true;
          throw parseError;
        }
      }catch(error){
        lastError=error;
        log("LLM "+provider.id+": "+reasonOf(error));
        if(!error.retryable||attempt===1)break;
      }
    }
  }
  throw lastError;
}
