import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import vm from "node:vm";

const js=await readFile(new URL("../public/app.js",import.meta.url),"utf8");
const source=js.slice(js.indexOf("async function start(){"),js.indexOf("function renderQuestion(){"));

async function run(status){
  const elements=new Map();
  const $=id=>{if(!elements.has(id))elements.set(id,{value:id==="subject"?"poo":"",disabled:false,textContent:""});return elements.get(id);};
  const state={mode:"impara",count:5,finishing:false};
  const notices={};
  const context=vm.createContext({
    $,state,Date,Error,Array,
    document:{querySelectorAll:()=>[]},
    periodBlocksStart:()=>false,syncStart(){},renderSubjectOptions(){},selectedTheme:()=>null,
    setNotice:(id,msg)=>{notices[id]=msg;},
    fetch:async()=>new Response(JSON.stringify(status===200
      ?{sessionId:"s1",questions:[{id:"q0"}],notice:"online"}
      :{error:"erro "+status}),{status}),
    hasSemesterCoverage:()=>true,
    createDemoQuestions:()=>Array.from({length:5},(_,i)=>({id:"q"+i,subjectId:"poo",topic:"t",prompt:"p",options:["a","b","c","d"]})),
    SUBJECTS:[{id:"poo",name:"POO"}],
    stopTimer(){},visible(){},renderQuestion(){},tick(){},setInterval(){}
  });
  await vm.runInContext(source+"\nstart()",context);
  return {state,notices};
}

test("início do quiz usa o banco local em 404, 405 e 5xx",async()=>{
  for(const status of [404,405,500,502,503,504,520,522,524]){
    const {state,notices}=await run(status);
    assert.equal(state.sessionId,null,String(status));
    assert.equal(state.questions.length,5,String(status));
    assert.match(notices["quiz-notice"],/Modo demonstração local/);
  }
});

test("início do quiz mantém sessão online e erros de validação e limite",async()=>{
  assert.equal((await run(200)).state.sessionId,"s1");
  for(const status of [400,403,429]){
    const {state,notices}=await run(status);
    assert.equal(state.questions,undefined);
    assert.equal(state.demoQuestions,undefined);
    assert.equal(notices["start-notice"],"erro "+status);
  }
});
