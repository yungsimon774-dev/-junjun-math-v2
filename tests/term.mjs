import assert from 'node:assert/strict';
globalThis.window={};
const saved=new Map();
globalThis.localStorage={getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v)};
for(const name of ['v12-config','courses','v12-bank-foundation','v12-bank-application','v12-bank-visual','v12-bank-symbol','v12-bank-life','v12-skill-map'])await import(`../${name}.js`);
const {SchoolEngine,clockText,angleType,silhouette}=await import('../v12-term.js');
const {V12Store}=await import('../v12-store.js');
const {buildTutor}=await import('../v12-tutor.js');
const {picture}=await import('../v12-art.js');
const {createVerticalRound}=await import('../v12-vertical.js');
const store=new V12Store(),engine=new SchoolEngine(store);
engine.installTerm();
const all=engine.termItems;
assert.equal(all.filter(q=>q.pack).length,240);
assert.equal(all.filter(q=>!q.pack).length,870);
assert.equal(new Set(all.map(q=>JSON.stringify([q.prompt,q.fig]))).size,all.length);
for(const q of all){
 const v=q.options[q.answer];
 assert.ok(v&&q.explain&&q.hint&&q.options.length>=2);
 assert.equal(q.options.length,new Set(q.options).size);
 assert.ok(Number.isNaN(+v)||(+v>=0&&+v<=100),q.qid);
 assert.doesNotMatch(q.prompt+q.explain+q.options,/undefined|NaN/);
 assert.equal(buildTutor(q,{stage:'teach'}).steps.at(-1),q.explain);
 if(q.fig){
  const [type,a,b]=q.fig,html=picture(q.fig);
  assert.ok(html?.startsWith('<svg'));assert.doesNotMatch(html,/undefined|NaN/);
  if(type==='ruler')assert.equal(+v,b-a);
  if(type==='angle')assert.equal(v,angleType(a));
  if(type==='dots')assert.equal(+v,a*b);
  if(type==='clock'&&q.kind==='读钟面')assert.equal(v,clockText(a));
  if(type==='blocks'&&!q.pack)assert.equal(+v,silhouette(a,b).flat().reduce((x,y)=>x+y));
 }
 if(q.kind==='乘法口诀'){const [x,y]=q.prompt.match(/\d+/g).map(Number);assert.equal(+v,x*y);assert.ok(y<=(q.unit===4?6:9))}
}
for(let n=1;n<=8;n++){
 store.state.settings.pepUnit=n;
 for(let i=0;i<12;i++){
  const items=engine.buildDiagnostic(2).items;
  assert.equal(items.length,15);
  assert.equal(new Set(items.map(r=>r.question.qid)).size,15);
  assert.equal(new Set(items.map(r=>r.question.unit)).size,n);
  assert.ok(items.every(r=>r.question.unit<=n&&!r.question.pack));
 }
 for(let tier=0;tier<3;tier++){
  const s=engine.buildPack(n,tier);
  assert.equal(s.items.length,5);
  assert.ok(s.items.every(i=>i.question.unit===n&&i.question.pack&&i.question.difficultyRank===tier+1));
  for(const item of s.items)engine.recordResult(item,{firstCorrect:true});
  const ids=new Set(s.items.map(x=>x.question.qid));
  assert.ok(engine.buildPack(n,tier).items.every(i=>!ids.has(i.question.qid)));
 }
 assert.equal(engine.overallMastery(),0);
 assert.equal(engine.weakSkills().length,0);
}
for(const q of ['g2u1','pep2a1','pep2a8','hg2a7'].map(id=>engine.byCourse.get(id)[0]))engine.scheduleReview(q,1);
store.state.settings.pepUnit=4;store.save();
assert.equal(engine.allDue().length,4);
assert.equal(engine.dueReviews().length,1);
assert.equal(engine.buildReviewSession().items[0].question.unit,1);
assert.equal(engine.buildReviewSession(true).items.length,3);
assert.equal(new V12Store().state.settings.pepUnit,4);
for(let i=0;i<100;i++)assert.ok(createVerticalRound('+',2).questions.every(q=>q.a+q.b<=100));
console.log('PASS 8 units, 96 diagnostics, 24 tier/unit packs, term-only scheduling, SVG diagrams and progress.');

