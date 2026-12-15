// Jointed SVG characters. All coordinates use the same 160 × 180 stage.
const pets=[
 {name:'米粒',kind:'pup',fur:'#f8b565',shade:'#cf692f',ear:'#9d5032',suit:'#00c2ba',move:'摇摇尾巴',cheer:'汪！一起出发！'},
 {name:'橘子',kind:'cat',fur:'#ffbe49',shade:'#ed7628',ear:'#f89a31',suit:'#8658ee',move:'伸个懒腰',cheer:'喵！击个掌！'},
 {name:'糯米',kind:'bun',fur:'#fffdfc',shade:'#e2d2ee',ear:'#fffafd',suit:'#f64d88',move:'蹦蹦跳',cheer:'蹦！跳到月亮上！'},
 {name:'团团',kind:'panda',fur:'#ffffff',shade:'#bcd6f9',ear:'#202849',suit:'#0d9ae7',move:'转个圈圈',cheer:'呼！转一圈！'}
];
const ink='#18264d',milk='#fff7df';
const path=(d,f,s='none',w=2.8)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const oval=(x,y,a,b,f,s='none',w=2.8)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const line=(d,c=ink,w=2.8)=>path(d,'none',c,w);
const mirror=f=>f+'<g transform="translate(160 0) scale(-1 1)">'+f+'</g>';
const gradient=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".55" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const star=path('M0 -11L4 -4L12 -3L6 3L7 11L0 7L-7 11L-6 3L-12 -3L-4 -4Z','#ffde47','#d57916',1.5)+line('M-6 -1L-3 -2L0 -7','#fff7bc',2);
function face(p,id){
 const boy=!p,cat=p?.kind==='cat',bun=p?.kind==='bun',bear=p?.kind==='panda',dog=p?.kind==='pup';
 const ear=p?.ear||'#ffa268', color='url(#'+id+'fur)';
 const ears=dog?path('M54 47C31 30 15 42 16 58Q17 76 29 85Q40 90 49 61Z',ear,ink)+line('M24 51Q27 44 36 47','#d0874c',4)
 :cat?path('M32 64Q29 18 37 19Q47 18 67 41Z',ear,ink)+path('M39 53L39 30Q46 32 54 44Z','#ff9185')
 :bun?path('M49 55C23 23 34 2 46 5Q66 6 68 49Z',ear,ink)+path('M52 45Q34 12 46 13Q54 14 59 41Z','#ff9fa9')
 :bear?oval(40,44,21,21,ear,ink)+oval(41,44,13,13,'#424874')
 :oval(37,78,11,13,'#ffa77b',ink)+oval(35,77,4,5,'#df684c');
 const hair=path('M35 76Q23 60 32 45L23 48Q27 34 42 29L34 26Q45 19 59 21Q66 11 82 15L78 8Q94 9 101 19Q114 15 126 26L119 28Q139 43 125 75L117 84L113 58Q95 53 84 42Q77 55 57 56L62 48Q56 55 46 58L43 82Z','#372342',ink)+path('M31 42Q50 27 67 30L61 25Q75 18 88 24L85 18Q102 21 109 33Q92 28 80 31L85 34Q67 31 48 41L52 36Z','#70404b')+line('M49 33L57 30M68 25L73 24','#b56d58',3);
 const eye=oval(60,75,8.6,11,'#241c39',bear?'#647aa2':'none',1.2)+oval(60,80,5,4,'#814734')+oval(57,71,3.7,3.7,'white')+oval(63,78,1.7,1.7,'white');
 return `<g class="cr-head">
 <g class="cr-ear">${ears}</g><g transform="translate(160 0) scale(-1 1)"><g class="cr-ear">${ears}</g></g>
 ${path(boy?'M36 68Q34 31 80 31Q126 31 124 68L123 84Q119 111 80 112Q41 111 37 84Z':'M29 76C31 44 53 33 80 33C107 33 129 44 131 76Q141 113 80 115Q19 113 29 76Z',color,ink,3.3)}
 ${boy?hair:dog?path('M77 35Q75 63 58 85C37 110 77 118 97 110Q119 102 101 84Q84 60 83 35Z',milk)
 :bear?mirror('<g transform="rotate(28 58 75)">'+oval(58,75,15,19,'#232645')+'</g>')
 :cat?mirror(path('M30 69L44 72L31 76M30 79L42 83L33 86M59 39L68 37L69 52Z','#dc681b'))+path('M75 35L85 35L80 52Z','#de6719')+oval(80,95,26,16,milk):''}
 ${mirror(oval(boy?51:47,87,7,4.3,'#ff8c89'))}
 ${cat?mirror(line('M41 87L23 84M41 91L26 95',ink,2)):''}
 ${bear?'':mirror(line('M53 60Q58 56 64 59',boy?'#512136':dog?'#fff1cc':'#743f4a',3))}
 <g class="cr-eyes">${mirror(eye)}</g>
 <g class="cr-smile">${mirror(line('M52 76Q59 64 68 76',ink,4))}</g>
 ${boy?path('M69 89Q79 91 91 89C91 105 69 106 69 89Z','#7e213e',ink,2)+path('M73 97Q80 92 87 97Q80 103 73 97','#ff7882')+line('M78 82L80 83','#f2905a',2)
 :path('M72 93Q80 89 88 93C90 112 70 112 72 93Z','#fb5d78',ink,2.1)+line('M80 94L80 101','#dd4660',1.5)+path('M68 90Q73 98 80 90Q87 98 92 90',bear?'white':dog||cat?milk:'white',ink,2.4)+path('M73 84Q80 80 87 84Q86 90 80 91Q74 90 73 84Z',bun?'#ef7589':ink,ink,1.4)+oval(78,85,2,1,'#ffffffaa')}
 </g>`;
}
const tennis=`<circle cx="20" cy="20" r="18" fill="#d9f834" stroke="#1a5066" stroke-width="2.8"/>
  <path d="M9 7Q25 16 10 34M29 6Q15 23 32 32" stroke="white" stroke-width="3" fill="none"/>
  <ellipse cx="15" cy="9" rx="5" ry="2.5" fill="#fff9"/>`;
function body(p,id){
 const suit=p?.suit||'#ff6b35',glove='url(#'+id+'snow)',boot='#30499a';
 const arm=path('M52 113Q40 110 33 100L21 110Q31 134 54 132Z',suit,ink)+path('M37 107L24 118L19 111L31 101Z',glove,ink,2)
 + (p?oval(22,99,13,14,glove,ink)+oval(22,103,6,5,'#f0898a')+oval(15,97,2.3,2.5,'#f0898a')+oval(22,94,2.4,3,'#f0898a')+oval(29,97,2.3,2.5,'#f0898a')
 :path('M29 105Q41 96 35 92Q32 90 28 94C28 76 22 78 21 89Q13 74 13 91Q5 81 8 96Q1 94 10 105Q16 116 29 105Z',glove,ink));
 const tail=p&&p.kind!=='panda'?p.kind==='bun'?oval(113,135,12,12,'white',ink)
 :'<g class="cr-tail">'+line('M100 136Q164 158 153 107Q149 91 155 85',ink,15)+line('M100 136Q164 158 153 107Q149 91 155 85',p.fur,10)+line('M153 107Q149 91 155 85',milk,10)+'</g>':'';
 return `${tail}
 <g class="cr-boots">${mirror(path('M55 135L77 142L74 162L48 161Z',glove,ink)+path('M73 156Q48 144 43 159L43 165Q44 170 73 168Z',boot,ink)+line('M49 160L57 159','#6be8ff',3))}</g>
 <g class="cr-chest">
 <rect x="41" y="99" width="78" height="40" rx="10" fill="#2464b7" stroke="${ink}" stroke-width="3"/>
 <g class="cr-wave">${arm}</g>
 <g transform="translate(160 0) scale(-1 1)"><g class="cr-other">${arm}${p?'':'<g class="cr-held" transform="translate(10 87) scale(.62)">'+tennis+'</g>'}</g></g>
 ${path('M56 107Q44 126 49 146Q80 158 111 146Q116 126 104 107Z',glove,ink,3)}
 ${path('M49 112L39 131L52 128L55 139L73 117Z',suit,ink,2)}
 ${path('M51 102Q77 114 109 102L110 116Q80 131 50 116Z',suit,ink)}
 ${line('M55 115Q83 124 105 114','#ffffff80',3)}
 ${oval(80,135,14,14,boot,ink,2)}
 <g transform="translate(80 134) scale(.9)">${star}</g>
 ${face(p,id)}</g>`;
}
function figure(p,id,portrait=false){
 return `<svg class="cr-art" viewBox="${portrait?'6 0 148 132':'0 0 160 180'}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
 <defs>${gradient(id+'fur',p?.fur||'#ffdbab',p?.shade||'#ff9c70')}${gradient(id+'snow','#fff','#91c1ff')}</defs>
 ${portrait?face(p,id):`<ellipse class="cr-shadow" cx="80" cy="168" rx="49" ry="7" fill="#243876" opacity=".34"/>
 <g class="cr-jump"><g class="cr-turn">${body(p,id)}</g></g>
 <g class="cr-pop"><g transform="translate(21 44)">${star}</g><g transform="translate(145 28) scale(.75)">${star}</g><g transform="translate(132 7) scale(.44)">${star}</g></g>`}
 </svg>`;
}

const terrain=`<svg class="cr-hill" viewBox="0 0 360 60" preserveAspectRatio="none" aria-hidden="true">
 <defs>${gradient('crLand','#5bdbe8','#4493ec')}</defs>
 <path fill="#5abfff" d="M0 21L26 5L51 18L77 1L137 31L201 38L295 12L318 21L346 2L360 10V60H0Z"/>
 <path fill="#aaf8fe" d="M0 26Q180 -23 360 26V61H0Z"/>
 <path fill="url(#crLand)" d="M0 31Q180 -14 360 31V61H0Z"/>
 ${[[27,41,10],[128,36,8],[212,20,5],[320,47,18],[166,53,23],[294,28,6],[110,51,5]].map(([x,y,r])=>oval(x,y+2,r,r*.29,'#9ceaff')+oval(x,y,r,r*.29,'#3a9fe0')).join('')}
 </svg>`;
export function mountCrew(store,refresh){
 const get=id=>document.getElementById(id);
 const index=()=>Math.max(0,pets.findIndex(p=>p.kind===store.state.settings.buddy));
 const dock=get('crewDock'),stage=get('crewStage'),lead=get('captain'),friend=get('sidekick'),game=get('crewGame');
 stage.insertAdjacentHTML('afterbegin',terrain);
 stage.insertAdjacentHTML('beforeend',`<div class="cr-flight" aria-hidden="true"><svg viewBox="0 0 40 40">
  ${tennis}</svg></div>`);
 const resetPlay=e=>{if(e.animationName==='crGrin')e.currentTarget.classList.remove('cr-play')};
 lead.onanimationend=friend.onanimationend=resetPlay;
 const speech=get('crewSpeech');
 const line=get('crewLine');
 lead.innerHTML=figure(null,'heroBoy');
 dock.innerHTML=pets.map((p,i)=>`<button type="button" data-pet="${p.kind}" aria-label="选择${p.name}作为搭档">${figure(p,'pick'+i,true)}</button>`).join('');
 let current=-1,action=0;
 function sync(){
   const i=index(),p=pets[i];
   if(store.state.settings.motion===false)stage.classList.remove('cr-toss');
   if(i===current)return;
   current=i;
   stage.classList.remove('cr-toss');
   friend.classList.remove('cr-play');
   if(line.textContent.includes(' · '))line.textContent=p.name+' · '+line.textContent.split(' · ').pop();
   for(const el of [friend,game]){
     el.dataset.kind=p.kind;
     el.innerHTML=figure(p,el.id);
   }
   friend.setAttribute('aria-label',p.name+'，点一下'+p.move);
   game.setAttribute('aria-label','和'+p.name+'击掌');
   [...dock.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   speech.textContent='点我抛球';
   get('crewName').textContent=p.name;
   action=0;
 }
 // Restart the action, including when the same companion is tapped twice.
 function perform(node){
   node.classList.remove('cr-play');
   void node.offsetWidth;
   node.classList.add('cr-play');
 }
 function home(team=false){
   const p=pets[index()];
   stage.classList.remove('cr-toss');
   speech.textContent=team?'接住啦！':[p.move,'击个掌！','好搭档！'][action++%3];
   if(team){
     perform(lead);
     if(store.state.settings.motion!==false&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)stage.classList.add('cr-toss');
   }
   friend.dataset.action=team?'team':String((action-1)%3);
   perform(friend);
 }
 lead.onclick=get('crewTalk').onclick=()=>home(true);
 friend.onclick=()=>home(false);
 const flight=stage.querySelector('.cr-flight');
 flight.onanimationend=e=>{if(e.animationName==='crPass')stage.classList.remove('cr-toss')};
 [...dock.children].forEach((b,i)=>b.onclick=()=>{
   if(index()!==i){
     store.state.settings.buddy=pets[i].kind;
     store.save();sync();refresh();
   }
   home();
 });
 game.onclick=()=>{
   perform(game);
   if(game.dataset.mood==='ready')line.textContent=pets[index()].name+' · '+pets[index()].cheer;
 };
 function react(mood,step=0){
   const p=pets[index()];
   const lines={
     ready:['我陪你一起想！','慢慢来，看清题。','下一站，出发！'][step%3],
     teach:'跟我看一遍吧！',hint:'一起找线索！',retry:'别急，再试一次！',
     learn:'一起看解法吧！',win:['太棒了！击掌！','答对啦！','漂亮！继续前进！'][step%3],
     recover:'你自己改对啦！',finish:'我们到站啦！'
   };
   game.classList.remove('cr-play');
   game.dataset.mood=mood;
   line.textContent=p.name+' · '+lines[mood];
   if(mood!=='ready'&&mood!=='teach')perform(game);
 }
 sync();
 return {sync,react,active:()=>pets[index()],portrait:()=>figure(pets[index()],'crewCard')};
}
