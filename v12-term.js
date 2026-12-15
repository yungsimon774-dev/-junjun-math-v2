import {practiceBank,levels} from './v12-practice.js?v=120210';
import {LearningEngine} from './v12-engine.js?v=120210';
export const chapters=[
 ['📏','长度单位','用尺量线段，选择厘米或米'],
 ['➕','100以内的加法和减法（二）','进位、退位、连续两问和加减混合'],
 ['📐','角的初步认识','寻找顶点，比一比锐角、直角和钝角'],
 ['🌱','表内乘法（一）','相同加数、2～6 的口诀和乘加乘减'],
 ['🧊','观察物体（一）','换个位置，从正面、右面和上面看'],
 ['🪐','表内乘法（二）','7、8、9 的口诀和解决问题'],
 ['🕰️','认识时间','读时钟，推算几分钟后的时间'],
 ['🎨','数学广角 · 搭配（一）','有顺序地找全，做到不重复、不遗漏']
].map(([icon,title,desc],i)=>({grade:2,id:'pep2a'+(i+1),unit:i+1,title,desc,icon,set:'pep2a'}));
const sample=list=>{
 const pool=[...list];
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 return pool;
};
export const clockText=t=>`${Math.floor(t/60)%12||12}:${String(t%60).padStart(2,'0')}`;
export const angleType=a=>a===90?'直角':a<90?'锐角':'钝角';
export const directions=['正面','右面','上面'];
export function silhouette(grid,side){
 if(side===2)return grid.map(row=>row.map(Number).map(n=>+!!n));
 const heights=side===0?grid[0].map((_,x)=>Math.max(...grid.map(row=>row[x]))):grid.map(row=>Math.max(...row)).reverse();
 return Array.from({length:Math.max(...heights)},(_,y)=>heights.map(h=>+(h>=Math.max(...heights)-y)));
}
export function termBank(){
 const all=[];
 function add(n,key,skill,prompt,value,hint,explain,fig=null,choices=null,level=2){
  const pack=key.startsWith('hg'),course=pack?{...chapters[n-1],id:'hg2a'+n,title:'黄冈风格 · '+chapters[n-1].title}:chapters[n-1],skillId=course.id+'::'+skill;
  const answer=String(value);
  const other=choices||[Number(value)-1,Number(value)+1,Number(value)+2,Number(value)+3].filter(v=>v>=0);
  const options=[...new Set([answer,...other.map(String)])].slice(0,4);
  const qid=course.id+'-'+key;
  let seed=41;for(const c of qid)seed=(31*seed+c.charCodeAt(0))>>>0;
  const pos=seed%options.length;
  options.splice(pos,0,options.shift());
  all.push({qid,courseId:course.id,courseTitle:course.title,grade:2,set:'pep2a',skillId,kind:skill,kindName:skill,template:skill,unitId:skillId,
   prompt,options,pack,answer:pos,hint,explain,fig,difficultyRank:level,unit:n,index:all.length});
 }
 for(let start=0;start<=5;start++)for(let end=start+2;end<=10;end++){
  add(1,'r'+start+'-'+end,'量线段',`看图，线段从刻度 ${start} 到 ${end}，长多少厘米？`,end-start,'看两端相差几个大格。',`${end}−${start}=${end-start}（厘米）。`,['ruler',start,end]);
 }
 for(const [i,[item,len,u]] of [['铅笔',16,'厘米'],['房门',2,'米'],['操场跑道一圈',200,'米'],['橡皮',4,'厘米'],['网球拍',60,'厘米'],['教室',8,'米'],['课桌',75,'厘米'],['跳绳',2,'米']].entries()){
  add(1,'u'+i,'选长度单位',`${item}${[1,6].includes(i)?'高':'长'}约 ${len}（　），用什么单位合适？`,u,'想想一根手指的宽和两臂伸开的长度。',`用${u}表示更合适。1米等于100厘米。`,null,['厘米','米']);
 }
 for(let i=1;i<=20;i++){
  add(1,'m'+i,'米和厘米',`1米长的彩带剪去${i*3}厘米，还剩多少厘米？`,100-i*3,'先把米换成厘米，再算剩下的长度。',`1米是100厘米，100−${i*3}=${100-i*3}（厘米）。`);
 }
 for(let i=0;i<48;i++){
  const a=24+i,b=11+(i*7)%15,c=3+i%7;
  add(2,'p'+i,(a%10+b%10>=10?'进位加':'不进位加'),`${a}+${b}=?`,a+b,'数位对齐，先算个位，满十向十位进一。',`${a}+${b}=${a+b}。`);
  add(2,'s'+i,(a%10<b%10?'退位减':'不退位减'),`${a}-${b}=?`,a-b,'个位不够减时，从十位退一当十。',`${a}−${b}=${a-b}。`);
  add(2,'mix'+i,'加减混合',`${a}＋${b}－${c}＝？`,a+b-c,'从左到右算，先记下第一步的结果。',`${a}+${b}=${a+b}，${a+b}−${c}=${a+b-c}。`,null,null,3);
  add(2,'more'+i,'比多少',`峻峻收集了${a}张星星贴纸，小宇比他${i%2?'少':'多'}${c}张。小宇有多少张？`,i%2?a-c:a+c,'找出谁多、谁少，再决定加还是减。',i%2?`${a}-${c}=${a-c}（张）。`:`${a}+${c}=${a+c}（张）。`);
  const x=12+i%30,y=2+Math.floor(i/8);
  add(2,'two'+i,'连续两问',`蓝队捡了${x}个球，红队比蓝队多捡${y}个。红队捡了多少个？想好后，填两队的总数。`,2*x+y,'先求红队捡了多少个，再把两队相加。',`${x}+${y}=${x+y}（个），${x}+${x+y}=${2*x+y}（个）。`,null,null,3);
 }
 for(let i=0;i<20;i++){
  const a=13+i,b=10+i,c=7+i%8;
  add(2,'chain'+i,'连加与连减',i%2?`${a}+${b}+${c}=?`:`${a+b+c}-${b}-${c}=?`,i%2?a+b+c:a,'从左往右计算，先把算出的数记下来。',i%2?`${a}+${b}=${a+b}，${a+b}+${c}=${a+b+c}。`:`${a+b+c}-${b}=${a+c}，${a+c}-${c}=${a}。`);
 }
 for(let i=0;i<12;i++){
  add(3,'vertex'+i,'找顶点',`图 ${i+1} 中，哪个点是角的顶点？`,['甲','乙','丙'][i%3],'找到两条边共同的端点。',`${['甲','乙','丙'][i%3]}是两条边相交的点。`,['vertex',i],['甲','乙','丙']);
 }
 const angles=['锐角','直角','钝角'];
 for(let i=0;i<36;i++){
  const angle=[30,90,115,55,90,145,75,90,165][i%9],rotate=10+Math.floor(i/9)*80+(i%9)*6;
  add(3,'angle'+i,'比较角的大小',`图 ${i+1} 中，两条边围成的彩色角是什么角？`,angleType(angle),'和书本的直角比一比，旋转不改变角的大小。',`它${angle===90?'和直角一样大':angle<90?'比直角小':'比直角大'}，是${angleType(angle)}。`,['angle',angle,rotate],angles);
 }
 for(let i=0;i<12;i++){
  const a=[35,90,135][i%3],b=[90,40,110,25][Math.floor(i/3)];
  add(3,'pair'+i,'角的张口',`第${i+1}组，哪边的角大？`,a===b?'一样大':a>b?'左边':'右边','角的大小看两边张开多少，和画出的边长无关。',a===b?'两边都是直角。':`${a>b?'左':'右'}边的角张口更大。`,['angles',a,b],['左边','右边','一样大']);
 }
 for(let a=2;a<=9;a++)for(let b=1;b<=a;b++){
  const n=a<=6?4:6,k=a+'-'+b;
  add(n,'mul'+k,'乘法口诀',`${b}×${a}=?`,a*b,'可以想口诀，也可以把相同的数连加。',`${b}×${a}=${a*b}。`);
  add(n,'group'+k,'相同加数',`有${b}排星星，每排${a}颗，一共有多少颗？`,a*b,'先数每排有几颗，再数有几排。',`${a}×${b}=${a*b}（颗）。`,['dots',a,b]);
  add(n,'bag'+k,'乘法应用',`峻峻带了${b}筒网球，每筒${a}个。他一共带了多少个球？`,a*b,'每筒的球数相同，可以用乘法。',`${a}×${b}=${a*b}（个）。`);
  if(b>1)add(n,'extra'+k,'乘加乘减',`${b}个盘子，每盘${a}颗草莓，${b%2?'又拿来':'吃掉'}1颗，现在共有多少颗？`,a*b+(b%2?1:-1),'先算原来的总数，再看是增加还是减少。',`${a}×${b}=${a*b}，${a*b}${b%2?'+':'-'}1=${a*b+(b%2?1:-1)}（颗）。`,null,null,3);
 }
 for(let i=0;i<12;i++){
  const k=i%3;
  add(5,'home'+i,'辨认观察方向',`小屋 ${i+1}，只看到${['有门的一面','有圆窗的一面','黄色的屋顶'][k]}，应该从哪里看？`,directions[k],'想象自己走到小屋的不同位置。',`从${directions[k]}看，可以看到${['正门','圆窗','整个屋顶'][k]}。`,['house',i],directions,1);
 }
 const layouts=[[[1,0],[2,1]],[[2,1],[1,0]],[[1,0,0],[1,1,1]],[[0,2],[1,1]],[[1,1],[1,1]],[[0,1,1],[1,1,0]],[[1,2,1],[0,1,0]],[[0,0,1],[1,1,1]],[[2,0],[1,1]],[[1,2,0],[1,1,1]],[[2,1,1],[1,0,0]],[[0,1],[1,1],[1,0]]];
 layouts.forEach((grid,i)=>directions.forEach((side,s)=>{
  const outline=silhouette(grid,s),total=outline.flat().reduce((a,b)=>a+b,0);
  add(5,`view${i}-${s}`,'换位置看物体',`积木 ${i+1}，从${side}看，能看到几个小正方形？`,total,'沿着指定方向看，前后重叠的位置只算一次。',`从${side}看，${outline.map(row=>row.reduce((a,b)=>a+b,0)).join('＋')}，共${total}格。`,['blocks',grid,s],null,2);
 }));
 for(let t=0;t<720;t+=5){
  const h=Math.floor(t/60)%12||12,m=t%60;
  add(7,'t'+t,'读钟面',`看钟面，图 ${(t/5*59+17)%144+1} 是几时几分？`,clockText(t),'短针指小时，长针每走一大格是5分。',`短针${m?'已过':'指着'}${h}，长针指向${m/5||12}，是${clockText(t)}。`,['clock',t],[clockText(t+5),clockText(t+60),clockText(t+715)]);
  if(m<=35&&m%10===0)add(7,'later'+t,'推算时间',`从${clockText(t)}开始练球，过20分钟是几点？`,clockText(t+20),'分针走过4大格，就是20分钟。',`${m}＋20＝${m+20}，所以是${clockText(t+20)}。`,['clock',t],[clockText(t+10),clockText(t+30),clockText(t+80)]);
 }
 for(let a=1;a<=6;a++)for(let b=a+1;b<=7;b++){
  const c=b+1;
  add(8,'order'+a+b,'有序排列',`用${a}、${b}、${c}这三张数字卡，摆出不同的两位数，每张只能用一次。十位是${a}的有几个？`,2,'固定十位，再依次更换个位。',`可以摆${a}${b}和${a}${c}，共2个。`,['cards',a,b,c],[1,3,6]);
  add(8,'without'+a+b,'有序排列',`十位和个位不能相同。用${a}、${b}、${c}三张卡片，能摆出几个两位数？`,6,'先选十位，每次再从另外两张里选一张。',`${a}${b}、${a}${c}、${b}${a}、${b}${c}、${c}${a}、${c}${b}，共6个。`,['cards',a,b,c],[2,3,9]);
  add(8,'max'+a+b,'数字搭配',`用${a}、${b}、${c}中的两张卡片，能摆出的最大两位数是几？`,10*c+b,'把最大的数字放在十位。',`十位放${c}，个位放${b}，得到${c}${b}。`,['cards',a,b,c],[10*b+c,10*c+a,10*a+c]);
 }
 for(let a=2;a<=4;a++)for(let b=2;b<=5;b++)add(8,'wear'+a+b,'分类搭配',`有${a}件不同的上衣和${b}条不同的裤子。各选一件，有几种穿法？`,a*b,'先固定一件上衣，配遍所有裤子。',`每件上衣有${b}种穿法，${a}×${b}=${a*b}（种）。`);
 practiceBank(add);
 return all;
}

// Existing question IDs stay valid. Only clearly compatible legacy items enter the term review.
function legacyUnit(q){
 if(!q)return 0;
 if(q.courseId==='g1u1')return 2;
 if(!['g1u2','g1u4','g1u13','g2u3'].includes(q.courseId))return 0;
 const s=q.prompt;
 if(q.courseId==='g2u3'){
  const pair=s.match(/^(\d)\s*×\s*(\d)\s*[=＝]/);
  return pair?(Math.max(+pair[1],+pair[2])>6?6:4):0;
 }
 if(/[×÷*/倍余]|[0-9]{3}/.test(s)||Number(q.options[q.answer])>100)return 0;
 if(q.courseId==='g1u2'||/^\d+\s*[+−-]\s*\d+\s*=/.test(q.explain))return 2;
 return 0;
}
export class SchoolEngine extends LearningEngine{
 installTerm(){
  this.termItems=termBank();
  for(const c of [...chapters,...chapters.map(c=>({...c,id:'hg2a'+c.unit,title:'黄冈风格 · '+c.title}))]){
   this.courseById.set(c.id,c);
   const qs=this.termItems.filter(q=>q.courseId===c.id);
   this.byCourse.set(c.id,qs);
   const units=[];
   for(const q of qs){
    if(this.byQid.has(q.qid)||!q.options[q.answer]||q.options.length<2)throw Error('同步题编号或答案异常');
    this.byQid.set(q.qid,q);
    if(!this.bySkill.has(q.skillId)){
     const questions=[];
     this.bySkill.set(q.skillId,questions);
     const unit={id:q.unitId,courseId:c.id,questions};
     units.push(unit);this.byUnit.set(q.unitId,unit);
    }
    this.bySkill.get(q.skillId).push(q);
   }
   this.unitsByCourse.set(c.id,units);
  }
 }
 get sync(){return this.store.state.profile.grade===2}
 get limit(){const v=this.store.state.settings.pepUnit;return Number.isInteger(v)&&v>=1&&v<=8?v:8}
 get scope(){return this.sync?'pep2a-'+this.limit:'g1'}
 getCourses(grade){return +grade===2?chapters.slice(0,this.limit):super.getCourses(grade)}
 extras(){return super.getCourses(2)}
 accepts(q){
  if(!q)return false;
  if(q.pack)return false;
  if(!this.sync)return q.courseId.startsWith('g1');
  const n=q.unit||legacyUnit(q);
  return n>0&&n<=this.limit;
 }
 allDue(){return super.dueReviews()}
 dueReviews(){return this.allDue().filter(r=>this.accepts(this.getQuestion(r.qid)))}
 weakSkills(count=8){
  const ids=new Set(this.getCourses(this.store.state.profile.grade).map(c=>c.id));
  return super.weakSkills(Infinity).filter(x=>ids.has(x.courseId)).slice(0,count);
 }
 recommendedCourse(grade=this.store.state.profile.grade){
  if(+grade!==2)return super.recommendedCourse(grade);
  const ranked=this.getCourses(grade).map(c=>({c,score:this.courseMastery(c.id)}));
  const weak=ranked.filter(x=>this.store.state.courseStats[x.c.id]?.attempts&&x.score<60).sort((a,b)=>a.score-b.score)[0];
  return (weak||ranked.find(x=>x.score===0)||ranked.sort((a,b)=>a.score-b.score)[0]).c;
 }
 dailyPlan(){
  const p=super.dailyPlan();
  if(this.sync)p.diagnosticPending=p.diagnosticPending||this.store.state.diagnostic.pepUnit!==this.limit;
  return p;
 }
 mixed(mode='diagnostic',count=15){
  const diagnostic=mode==='diagnostic';
  const groups=this.getCourses(2).map(c=>sample(this.unitsByCourse.get(c.id)).map(u=>sample(u.questions)));
  const chosen=[],order=sample(groups);
  for(let k=0;chosen.length<count;k++){
   const list=order[k%order.length],round=Math.floor(k/order.length);
   const q=list[round%list.length].pop();
   if(q)chosen.push(q);
   if(k>count*30)break;
  }
  const course={id:'pep2a-'+mode,title:diagnostic?'二上同步诊断':'二上总复习',icon:diagnostic?'🩺':'🚀',grade:2};
  return {id:mode+Date.now(),course,type:mode,pepUnit:this.limit,startedAt:Date.now(),
   items:sample(chosen).map(question=>({id:mode+question.qid,question,stage:diagnostic?'diagnostic':'independent',example:false}))};
 }
 buildPack(unit,tier){
  if(unit>this.limit||!this.sync||!levels[tier])throw Error('请先选择已学的单元和难度');
  const course=this.getCourse('hg2a'+unit),stats=this.store.state.questionStats;
  const pool=sample(this.byCourse.get(course.id).filter(q=>q.difficultyRank===tier+1));
  pool.sort((a,b)=>(stats[a.qid]?.attempts||0)-(stats[b.qid]?.attempts||0));
  return {type:'pack',id:'pack:'+Date.now(),course:{...course,title:course.title+' · '+levels[tier]},tier,startedAt:Date.now(),items:pool.slice(0,5).map(question=>({id:question.qid,stage:'independent',example:false,question}))};
 }
 buildDiagnostic(grade){return +grade===2?this.mixed():super.buildDiagnostic(grade)}
 buildReviewSession(extra=false){
  const rows=extra?this.allDue().filter(r=>!this.accepts(this.getQuestion(r.qid))):this.dueReviews();
  const items=rows.slice(0,this.store.state.settings.roundSize).map(({qid})=>({
   id:'review:'+qid,stage:'review',example:false,question:this.getQuestion(qid),reviewOriginalQid:qid
  }));
  return {id:'review:'+Date.now(),type:'review',extra,scope:this.scope,course:{id:'review',title:extra?'其他范围复习':this.sync?'二上到期复习':'一年级复习',icon:'🔁'},items,startedAt:Date.now()};
 }
 verificationVariant(source,excluded){
  if(!source.unit&&this.sync&&this.accepts(source)){
   const possible=(this.bySkill.get(source.skillId)||[]).filter(q=>this.accepts(q)&&q.template===source.template&&!excluded.has(q.qid)&&q.qid!==source.qid&&q.options[q.answer]!==source.options[source.answer]);
   return sample(possible)[0]||null;
  }
  return super.verificationVariant(source,excluded);
 }
}

