import {clockText,angleType,silhouette,directions} from './v12-term.js?v=120210';
const svg=(w,h,body,alt='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${alt?'role="img" aria-label="'+alt+'"':'aria-hidden="true"'}>${body}</svg>`;
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rad=a=>a*Math.PI/180,pt=(r,a)=>[r*Math.cos(rad(a)),r*Math.sin(rad(a))].join(',');
const line=(x,y,a,b,c,w=3)=>`<path d="M${x} ${y}L${a} ${b}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label=(x,y,t,size=13,c='#193664')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${c}">${t}</text>`;
const star=(x,y,r,c)=>`<path d="M0 -10L2.9 -3.9L9.5 -3.1L4.7 1.5L5.9 8.1L0 5L-5.9 8.1L-4.7 1.5L-9.5 -3.1L-2.9 -3.9Z" transform="translate(${x},${y}) scale(${r/10})" fill="${c}"/>`;
export function pilot(){
 return svg(200,174,`<defs>
 <linearGradient id="visor" x2=".4" y2="1"><stop stop-color="#adf7ff"/><stop offset="1" stop-color="#269be5"/></linearGradient>
 <linearGradient id="trim" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#a7d4ff"/></linearGradient>
 </defs>
 <g class="capsule">
 <g class="flame"><path fill="#ffb53c" d="M78 124Q79 154 100 171Q119 154 122 124Z"/><path fill="#fff" d="M88 124L100 157L112 124Z"/></g>
 <rect x="72" y="118" width="56" height="20" rx="9" fill="#334592"/>
 <path d="M66 89Q29 87 24 137Q47 123 73 127L126 127Q155 123 176 137Q171 87 134 89Z" fill="#ff7067" stroke="#c13d79" stroke-width="3"/>
 ${circle(100,69,60,'#3056b7')}${circle(100,68,57,'url(#trim)')}${circle(100,68,50,'url(#visor)')}
 <g fill="#915038"><path d="M74 51Q37 31 54 83Q66 92 79 66Z"/><path d="M126 51Q163 31 146 83Q134 92 121 66Z"/></g>
 <path d="M65 79Q61 40 100 38Q139 39 135 79Q130 111 100 110Q70 110 65 79" fill="#e8a869"/>
 <path d="M98 39Q94 65 79 79Q64 100 100 112Q136 100 121 79Q106 65 102 39Z" fill="#fff5da"/>
 <g class="blink">${[81,119].map(x=>circle(x,69,6,'#172547')+circle(x+1,67,2,'white')).join('')}</g>
 ${circle(76,80,4,'#ff9582')}${circle(124,80,4,'#ff9582')}
 <path d="M92 80Q100 76 108 80Q107 87 100 88Q93 87 92 80" fill="#233450"/>
 <path d="M91 90Q100 104 109 90Z" fill="#e65774" stroke="#452438" stroke-width="2.4"/>
 <path d="M63 44Q71 28 95 26" stroke="#fff" stroke-opacity=".8" stroke-width="6" fill="none" stroke-linecap="round"/>
 <path d="M42 96Q100 111 158 96Q157 133 100 132Q43 133 42 96" fill="url(#trim)" stroke="#4671bf" stroke-width="2"/>
 <g fill="#fff4de" stroke="#db905b" stroke-width="2"><ellipse cx="72" cy="102" rx="12" ry="9"/><ellipse cx="128" cy="102" rx="12" ry="9"/></g>
 ${circle(100,117,12,'#3a77d8')}${star(100,116,9,'#ffda49')}</g>`,'米粒驾驶星星飞船');
}
export function planet(){
 return svg(115,100,`<g transform="rotate(-22 57 50)"><ellipse cx="57" cy="50" rx="53" ry="12" fill="none" stroke="#c193ff" stroke-width="6"/>${circle(57,50,35,'#ff7867')}${circle(55,46,32,'#ffbf5a')}<path d="M26 34 Q58 47 86 33M28 61 Q52 72 84 63" stroke="#ff9166" stroke-width="7" fill="none"/><path d="M4 50A53 12 0 0 0 110 50" fill="none" stroke="#f9dbff" stroke-width="6" stroke-linecap="round"/>${circle(48,29,5,'#fff3b1')}</g>${star(94,9,7,'#fff4a5')}`+'' );
}
function dial(t){
 const hand=(angle,length,color,width)=>`<g transform="rotate(${angle} 100 100)">${line(100,107,100,100-length,color,width)}</g>`;
 return svg(200,200,`${circle(100,100,98,'#167cc7')}${circle(100,100,91,'#fffcf2')}
 ${times(60,i=>`<g transform="rotate(${i*6} 100 100)">${line(100,13,100,i%5?17:20,i%5?'#99b8d6':'#2e6198',i%5?1:3)}</g>`)}
 ${times(12,i=>label(100+66*Math.sin(rad(i*30)),105-66*Math.cos(rad(i*30)),i||12,15))}
 ${hand(t*.5,43,'#253869',7)}${hand(t*6,60,'#ec5346',4)}${circle(100,100,6,'#f99738')}${circle(100,100,2,'white')}`,'蓝色短时针和红色长分针的钟面');
}
function ruler(a,b){
 return svg(316,105,`<rect x="7" y="43" width="302" height="57" rx="9" fill="#ffe79e" stroke="#eeaa39" stroke-width="2"/>
 ${times(101,i=>line(18+2.8*i,44,18+2.8*i,i%10?i%5?51:56:65,'#774f33',i%10?1:2))}
 ${times(11,i=>label(18+28*i,82,i,13))}${label(293,95,'厘米',10)}
 ${[a,b].map(i=>`<path d="M${18+28*i} 22v22" stroke="#2360b6" stroke-dasharray="3 2" stroke-width="2"/>`).join('')}
 ${line(18+28*a,19,18+28*b,19,'#1765d6',5)}${[a,b].map(i=>circle(18+28*i,19,5,'#ff7050')).join('')}`,'刻度尺和端点对齐的线段');
}
function wedge(a,turn=0,len=56){
 return `<g transform="translate(76 76) rotate(${turn+a/2-90})">
 <path fill="#ffd363" d="M0 0 L${pt(26,-a)} A26 26 0 0 1 26 0 Z"/>
 <path d="M${pt(len,-a)} L0 0 L${len} 0" fill="none" stroke="#2364b7" stroke-width="5" stroke-linecap="round"/>${circle(0,0,5,'#ff6855')}</g>`;
}
function cubes(grid,side){
 const rows=grid.length,cols=grid[0].length;
 let art='';
 const pos=(x,y,z)=>[136+(x-cols/2)*31-(y-rows/2)*22,104+(x-cols/2)*12+(y-rows/2)*15-z*31];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)for(let z=0;z<grid[y][x];z++){
  const [a,b]=pos(x,y,z+1);
  art+=`<g transform="translate(${a},${b})" stroke="#125699" stroke-width="1.5" stroke-linejoin="round">
   <path d="M0 0l31 12 -22 15 -31 -12Z" fill="#ffe580"/>
   <path d="M-22 15l31 12v31l-31 -12Z" fill="#67dddf"/>
   <path d="M31 12l-22 15v31l22 -15Z" fill="#4d94ed"/></g>`;
 }
 const arrow=(x,y,dx,dy,idx)=>`<g opacity="${side===idx?1:.6}">${label(x,y,directions[idx],13,side===idx?'#c04123':'#183f77')}<path d="M0 0h25m-7 -6l7 6 -7 6" stroke="${side===idx?'#ee542f':'#2866a1'}" fill="none" stroke-width="3" transform="translate(${x+dx} ${y+dy}) rotate(${[-34,-159,90][idx]})"/></g>`;
 return svg(275,178,art+arrow(44,169,8,-16,0)+arrow(238,154,-8,-16,1)+arrow(201,16,0,6,2),'积木示意图，橙色箭头是观察方向');
}
export function projection(grid,side){
 const map=silhouette(grid,side);
 return svg(160,88,map.map((row,y)=>row.map((on,x)=>on?`<rect x="${81+(x-row.length/2)*26}" y="${45+(y-map.length/2)*26}" width="24" height="24" fill="${['#33c1cb','#478af3','#ffc950'][side]}" stroke="#254f8b" rx="2"/>`:'').join('')).join(''),'这个方向看到的图形');
}
export function picture(fig){
 if(!fig)return '';
 const [kind,a,b,c]=fig;
 switch(kind){
 case 'clock':return dial(a);
 case 'ruler':return ruler(a,b);
 case 'vertex':{
  const coords=[[115,96],[115-69*Math.cos(rad(15+a*4)),96-69*Math.sin(rad(15+a*4))],[174,32]];
  return svg(240,127,line(115,96,...coords[1],'#326ed3',4)+line(115,96,174,32,'#326ed3',4)+coords.map(([x,y],i)=>circle(x,y,5,'#ef6b31')+label(x,y+(i===0?23:-10),['甲','乙','丙'][(a+i)%3],16)).join(''),'标有甲乙丙的两条边');
 }
 case 'house':return svg(238,158,`<g stroke="#365688" stroke-width="2.2" stroke-linejoin="round"><path fill="#ffce56" d="M58 43l56 -22 72 25 -52 27Z"/><path fill="${['#9bdcf9','#ffd4a5','#a6ecd7'][a%3]}" d="M58 43l76 30v69L58 111Z"/><path fill="#879bee" d="M134 73l52 -27v69l-52 27Z"/><path fill="#fffce6" d="M82 121V76l28 11v46Z"/><ellipse cx="160" cy="90" rx="12" ry="15" fill="#dffaff"/></g>${label(26,122,'正面')}${label(211,115,'右面')}${label(118,15,'上面')}`,'小屋的屋顶、正门和侧窗');
 case 'angle':return svg(152,152,wedge(a,b),'请观察彩色角');
 case 'angles':return svg(305,124,`<g transform="translate(0 12)">${wedge(a,0,63)}<g transform="translate(151 0)">${wedge(b,0,44)}</g></g>`,'比较两个角');
 case 'rays':return svg(240,119,times(a,i=>`<path d="M120 105l${pt(85,-155+i*130/(a-1)+b)}" stroke="#145892" stroke-width="4" stroke-linecap="round"/>`)+circle(120,105,5,'#ef6d40'),'几条边共用同一个端点');
 case 'blocks':return cubes(a,b);
 case 'dots':return svg(220,Math.max(40,b*21),times(b,j=>times(a,i=>star(110+(i-(a-1)/2)*22,Math.max(20,10.5*b)+(j-(b-1)/2)*21,10,'#f68f13'))),'排成整齐的几排星星');
 case 'cards':return svg(240,78,[a,b,c].map((n,i)=>`<rect x="${15+73*i}" y="6" width="62" height="65" rx="12" stroke="#4372c6" stroke-width="2" fill="#fff"/>${label(46+73*i,51,n,34)}`).join(''),'三张数字卡片');
 }
}
export function mountDiscovery(root,kind){
 const grid=[[1,0,0],[1,2,1]],specs={
 clock:[0,715,5,505,'拨动分针','分针走一圈，时针走一大格。'],
 ruler:[3,10,1,6,'移动线段右端','起点在 2 厘米处，读数时别忘了减去它。'],
 angle:[15,165,5,90,'改变张口','和直角比较，看看张口怎么变。'],
 blocks:[0,2,1,0,'换个方向','遮住的方格只算一次。']
 };
 const [min,max,step,start,title,tip]=specs[kind];
 root.innerHTML=`<div class="demo-board"><div id="experiment"></div><output id="reading" for="range"></output><label for="range">${title}</label><input type="range" id="range" min="${min}" max="${max}" step="${step}" value="${start}"><div id="demoActions"></div><p>${tip}</p></div>`;
 const slider=root.querySelector('#range');
 const show=()=>{
  const v=Number(slider.value);
  root.querySelector('#experiment').innerHTML=kind==='blocks'?cubes(grid,v)+projection(grid,v):picture(kind==='ruler'?[kind,2,v]:[kind,v,0]);
  root.querySelector('#reading').textContent=kind==='blocks'?directions[v]+'看到的样子':kind==='clock'?clockText(v):kind==='ruler'?`${v} − 2 ＝ ${v-2} 厘米`:angleType(v);
 };
 slider.oninput=show;
 const buttons=kind==='blocks'?directions:kind==='clock'?['−5 分','整时','＋5 分']:kind==='angle'?['锐角','直角','钝角']:['短一点','移到 7','长一点'];
 root.querySelector('#demoActions').innerHTML=buttons.map(b=>`<button>${b}</button>`).join('');
 root.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
  const v=Number(slider.value);
  slider.value=kind==='blocks'?i:kind==='angle'?[45,90,130][i]:kind==='clock'?[(v+715)%720,Math.floor(v/60)*60,(v+5)%720][i]:[v-1,7,v+1][i];show();
 });
 show();
}
