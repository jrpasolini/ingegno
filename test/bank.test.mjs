import test from "node:test";
import assert from "node:assert/strict";
import {SUBJECTS,BANK,createDemoQuestions,hasSemesterCoverage,interleaveSemester,createSemesterAllocation} from "../public/bank.js";

test("IFES permite simulados de todos os tamanhos e cobre as cinco áreas",()=>{
  for(const count of [5,10,15,20]){
    const questions=createDemoQuestions("impara","ifes",count);
    assert.equal(questions.length,count);
    assert.equal(new Set(questions.map(q=>q.prompt)).size,count);
    assert.ok(questions.every(q=>q.subjectId==="ifes"&&q.options.length===4));
  }
  const questions=createDemoQuestions("impara","ifes",20);
  assert.deepEqual(new Set(questions.map(q=>q.topic)),new Set(SUBJECTS.find(subject=>subject.id==="ifes").topics));
  const cube=questions.find(q=>q.prompt.includes("caixa cúbica"));
  assert.equal(cube.options[cube.correctIndex],"96 cm²");
  const interest=questions.find(q=>q.prompt.includes("R$ 800,00"));
  assert.equal(interest.options[interest.correctIndex],"R$ 832,32");
  const scale=questions.find(q=>q.prompt.includes("1:500.000"));
  assert.equal(scale.options[scale.correctIndex],"15 km");
});

test("cada disciplina tem ao menos cinco questões de quatro alternativas",()=>{
  assert.equal(new Set(SUBJECTS.map(s=>s.id)).size,SUBJECTS.length);
  for(const s of SUBJECTS){
    assert.ok(BANK[s.id].length>=5);
    const qs=createDemoQuestions("impara",s.id,5);
    assert.equal(qs.length,5);
    for(const q of qs){
      assert.equal(q.options.length,4);
      assert.ok(q.correctIndex>=0&&q.correctIndex<4);
      assert.equal(new Set(q.options).size,4);
      assert.ok(q.explanation.length>10);
    }
  }
});

test("Redes de Computadores possui vinte questões autorais de demonstração",()=>{
  const qs=createDemoQuestions("impara","redes",20);
  assert.equal(qs.length,20);
  assert.equal(new Set(qs.map(q=>q.prompt)).size,20);
  assert.ok(qs.some(q=>q.topic==="Modelo OSI"));
  assert.ok(qs.some(q=>q.topic.includes("Atraso")));
  assert.ok(qs.some(q=>q.topic.includes("História")));
});

test("Sapienza com cinco questões seleciona cinco matérias distintas",()=>{
  for(let i=0;i<25;i++){
    const qs=createDemoQuestions("sapienza",null,5);
    assert.equal(qs.length,5);
    assert.equal(new Set(qs.map(q=>q.subjectId)).size,5);
    assert.equal(hasSemesterCoverage(qs,5),true);
  }
});

test("Sapienza distribui 10, 15 e 20 questões dentro da cota de cada matéria",()=>{
  const total=SUBJECTS.length;
  for(const count of [10,15,20]){
    const qs=createDemoQuestions("sapienza",null,count);
    assert.ok(hasSemesterCoverage(qs,count));
    const per=SUBJECTS.map(s=>qs.filter(q=>q.subjectId===s.id).length);
    assert.ok(per.every(n=>n>=Math.floor(count/total)&&n<=Math.ceil(count/total)));
    assert.equal(per.reduce((a,b)=>a+b,0),count);
    const mixed=interleaveSemester([...qs].sort((a,b)=>a.subjectId.localeCompare(b.subjectId)));
    assert.ok(hasSemesterCoverage(mixed,count));
    for(let i=0;i+total<=count;i+=total){
      assert.equal(new Set(mixed.slice(i,i+total).map(q=>q.subjectId)).size,total);
    }
    assert.deepEqual(new Set(mixed.map(q=>q.id)),new Set(qs.map(q=>q.id)));
  }
});

test("a alocação da geração por IA usa quantidades inteiras e equilibradas",()=>{
  for(const count of [5,10,15,20]){
    for(let n=0;n<10;n++){
      const allocation=createSemesterAllocation(count);
      assert.deepEqual(new Set(Object.keys(allocation)),new Set(SUBJECTS.map(s=>s.id)));
      assert.equal(Object.values(allocation).reduce((a,b)=>a+b,0),count);
      assert.ok(Object.values(allocation).every(x=>x>=Math.floor(count/SUBJECTS.length)&&x<=Math.ceil(count/SUBJECTS.length)));
    }
  }
});

test("rejeita provas incompletas, enviesadas e matérias desconhecidas",()=>{
  assert.equal(hasSemesterCoverage(createDemoQuestions("impara","agil",5),5),false);
  const qs=createDemoQuestions("sapienza",null,10);
  const ids=[...new Set(qs.map(q=>q.subjectId))];
  assert.ok(ids.length>=2);
  const tampered=qs.map(q=>({...q}));
  for(const question of tampered) if(question.subjectId===ids[1]) question.subjectId=ids[0];
  assert.equal(hasSemesterCoverage(tampered,10),false);
  assert.equal(hasSemesterCoverage([{subjectId:"nao-existe"}],1),false);
  assert.equal(hasSemesterCoverage(qs.slice(0,9),10),false);
});
