import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {SUBJECTS,BANK,createDemoQuestions,filterableTopics,canFilterByTopic} from "../public/bank.js";
import {PERIODS,subjectsFor} from "../public/periods.js";
import {CURRICULUM,buildStudyContext} from "../curriculum.mjs";

const PERIOD4=["comportamento","poo","indicadores-ti","gerencia-configuracao","pensamento-computacional"];
const NEW_COUNTS={
  comportamento:72,
  poo:70,
  "indicadores-ti":48,
  "gerencia-configuracao":60,
  "pensamento-computacional":72
};

function assertQuestionShape(q,label){
  assert.equal(q.options.length,4,label);
  assert.equal(new Set(q.options.map(o=>o.trim().toLowerCase())).size,4,label);
  assert.ok(Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<=3,label);
  assert.ok(q.prompt.length>=15,label);
  assert.ok(q.explanation.length>=20,label);
}

test("o 4º período lista as cinco disciplinas de 2026.4 na ordem combinada",()=>{
  const quarto=PERIODS.find(period=>period.id==="4");
  assert.deepEqual(quarto.subjectIds,PERIOD4);
  assert.deepEqual(subjectsFor(quarto,SUBJECTS).map(subject=>subject.id),PERIOD4);
  for(const id of ["indicadores-ti","gerencia-configuracao","pensamento-computacional"]){
    assert.ok(SUBJECTS.some(subject=>subject.id===id),id);
    assert.equal(PERIODS.find(period=>period.id==="outros").subjectIds.includes(id),false);
  }
  assert.equal(SUBJECTS.find(subject=>subject.id==="poo").name,"Programação Orientada a Objetos");
  assert.ok(SUBJECTS.find(subject=>subject.id==="poo").topics.includes("Polimorfismo em Java"));
  assert.deepEqual(
    SUBJECTS.find(subject=>subject.id==="poo").topics,
    ["Introdução à programação OO em Java","Herança em Java","Polimorfismo em Java","Exceções em Java","Threads e multiprogramação","Persistência com JPA e ORM"]
  );
});

test("o banco estático inclui as 322 questões novas e preserva as demo antigas",()=>{
  assert.equal(BANK.comportamento.length,6+NEW_COUNTS.comportamento);
  assert.equal(BANK.poo.length,10+NEW_COUNTS.poo);
  assert.equal(BANK["indicadores-ti"].length,NEW_COUNTS["indicadores-ti"]);
  assert.equal(BANK["gerencia-configuracao"].length,NEW_COUNTS["gerencia-configuracao"]);
  assert.equal(BANK["pensamento-computacional"].length,NEW_COUNTS["pensamento-computacional"]);
  const added=PERIOD4.reduce((sum,id)=>sum+(id==="comportamento"||id==="poo"?BANK[id].length-(id==="comportamento"?6:10):BANK[id].length),0);
  assert.equal(added,322);
  for(const id of PERIOD4){
    const subject=SUBJECTS.find(item=>item.id===id);
    for(const [index,row] of BANK[id].entries()){
      const label=id+"#"+index;
      assert.equal(row.length,7,label);
      assert.equal(new Set(row.slice(1,5)).size,4,label);
      assert.ok(row[0].length>=15,label);
      assert.ok(row[5].length>=20,label);
      assert.ok(subject.topics.includes(row[6]),label+" tópico "+row[6]);
    }
    for(const topic of subject.topics){
      assert.ok(BANK[id].some(row=>row[6]===topic),id+" sem questões de "+topic);
    }
  }
});

test("Impara pode sortear a disciplina inteira ou um único tema",()=>{
  for(const id of PERIOD4){
    assert.equal(canFilterByTopic(id),true,id);
    const whole=createDemoQuestions("impara",id,10);
    assert.equal(whole.length,10);
    for(const q of whole) assertQuestionShape(q,id);
    for(const topic of filterableTopics(id)){
      const filtered=createDemoQuestions("impara",id,5,topic);
      assert.equal(filtered.length,5,id+" / "+topic);
      assert.ok(filtered.every(q=>q.subjectId===id&&q.topic===topic),id+" / "+topic);
      for(const q of filtered) assertQuestionShape(q,topic);
    }
  }
  const poli=createDemoQuestions("impara","poo",20,"Polimorfismo em Java");
  assert.ok(poli.length>=10&&poli.length<=20);
  assert.ok(poli.every(q=>q.topic==="Polimorfismo em Java"));
  assert.throws(()=>createDemoQuestions("impara","poo",5,"Tema inexistente"));
});

test("o filtro por tema só aparece quando os tópicos batem com o banco",()=>{
  assert.equal(canFilterByTopic("ifes"),true);
  assert.equal(canFilterByTopic("agil"),false);
  assert.equal(canFilterByTopic("redes"),false);
  assert.deepEqual(filterableTopics("agil"),[]);
});

test("a geração por IA usa a síntese do tema e respeita o filtro",()=>{
  for(const id of PERIOD4){
    const subject=SUBJECTS.find(item=>item.id===id);
    assert.deepEqual(CURRICULUM[id].modules.map(module=>module.title),subject.topics);
    for(const module of CURRICULUM[id].modules){
      assert.ok(module.guidance.length>700,module.title);
      assert.match(module.guidance,/Síntese autoral/);
    }
  }
  const whole=buildStudyContext("impara","indicadores-ti",10);
  assert.match(whole,/Introdução aos indicadores de desempenho/);
  assert.match(whole,/OKR/);
  const theme=buildStudyContext("impara","poo",5,null,"Polimorfismo em Java");
  assert.match(theme,/Polimorfismo em Java/);
  assert.match(theme,/upcasting|Downcasting|downcasting/i);
  assert.doesNotMatch(theme,/Persistência com JPA e ORM/);
  assert.doesNotMatch(theme,/DISCIPLINA comportamento/);
  assert.throws(()=>buildStudyContext("impara","poo",5,null,"Tema inexistente"));
  const sapienza=buildStudyContext("sapienza",null,15);
  assert.match(sapienza,/DISCIPLINA indicadores-ti/);
  assert.match(sapienza,/DISCIPLINA gerencia-configuracao/);
  assert.match(sapienza,/DISCIPLINA pensamento-computacional/);
  assert.ok(sapienza.length<90000,"contexto Sapienza precisa caber no prompt");
});

test("a interface oferece o seletor de tema no Impara",async()=>{
  const html=await readFile(new URL("../public/index.html",import.meta.url),"utf8");
  const js=await readFile(new URL("../public/app.js",import.meta.url),"utf8");
  assert.match(html,/id="theme"/);
  assert.match(html,/id="theme-wrap"/);
  assert.match(html,/>TEMA</);
  assert.match(js,/theme/);
  assert.match(js,/canFilterByTopic/);
});
