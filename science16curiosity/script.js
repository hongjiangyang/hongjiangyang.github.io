import {axes,questions,scenarios,families,types,score,classify,clarity,journey,endpointLetters,endpointWords,typeCode} from './data.js?v=6.0';
const $=s=>document.querySelector(s), letters=endpointLetters,words=endpointWords;
import {profiles} from './profiles.js?v=6'
import {qr} from './qr.js?v=6'
const code=typeCode;
function portrait(id){
 return `<span class="portrait" aria-hidden="true" style="--x:${id%4*100/3}%;--y:${Math.floor(id/4)*100/3}%"></span>`
}
$('#crew').innerHTML=[0,5,10,15].map(portrait).join('')
function reading(t){
 const [,line,story,blind,challenge]=profiles[t.id]
 const min=Math.min(...scores.map(Math.abs))
 const neighbors=axes.flatMap((axis,i)=>{
  if(Math.abs(scores[i])!==min)return []
  const other=types.find(o=>o.bits.every((bit,k)=>bit===(k===i?1-t.bits[k]:t.bits[k])))
  return [`<li>如果「${axis.name}」换到另一侧，你可以看看 <b>${other.name}</b>（${code(other)}）。</li>`]
 })
 const middle=answers.filter(v=>v===0).length
 const mixed=axes.filter((_,i)=>{
  const responses=questions.filter(q=>q.axis===i).map(q=>answers[q.id]*q.sign)
  return responses.some(v=>v<0)&&responses.some(v=>v>0)
 })
 return `<h2>${line}</h2><p>${story}</p><h3>容易错过的地方</h3><p>${blind}</p>
 <div class="challenge"><b>今天的好奇心挑战</b><p>${challenge}</p></div>
 <h3>回看你的 36 次选择</h3><p>你有 ${middle} 次选择了“两边差不多”。${mixed.length?'在'+mixed.map(a=>a.name).join('、')+'上，你也曾在不同题目中分别偏向两端。':'其余回答在各维度内没有同时偏向两端。'}</p>
 ${min<=2/9?'<h3>离你很近的另一种可能</h3><p>以下维度的总分最靠近中点。这里用偏离不超过 6 分（满分 27 分）作为阅读提示。</p><ul>'+neighbors.join('')+'</ul>':''}
 <h3>四个维度，四种练习</h3>`
}
let answers=Array(questions.length).fill(null),page=0,ties={},scores=[],currentType=null;
const sections=['home','guide','quiz','tie','result'];
function show(id){sections.forEach(s=>$('#'+s).hidden=s!==id);window.scrollTo(0,0);}
function modal(content){$('#modal-content').innerHTML=content;$('#modal').showModal();}
$('#close-modal').onclick=()=>$('#modal').close();
$('#about').onclick=()=>modal(`<h2>关于探索性格测试</h2><p>用 6 段海港故事中的 36 个选择，描绘四组探索偏好。16 个角色只是便于理解和交流的描述，没有优劣，也不代表固定身份。</p><p>内容参考跨学科人物探索过程研究，四条轴和题目为原创设计，尚未完成独立样本的信效度验证。不是对人物的性格测量，也不能证明这套分类一定成立。</p><p>不要求填写身份信息；不上传回答，不使用分析或追踪工具。答题仅在当前页面内存中计算，刷新或关闭后清除。本测试不收集反馈。托管平台可能保留常规访问日志。</p>`);
$('#gallery').innerHTML=families.map((f,i)=>`<div class="family-group" style="--accent:${f.color};--bg:${f.bg}"><h3 style="color:${f.color}">${f.name}</h3><p>${f.line}</p><div class="type-grid">${types.filter(t=>t.family===i).map(t=>`<button class="type-tile" data-type="${t.id}">${portrait(t.id)}<b>${t.name}</b><small>${code(t)}</small></button>`).join('')}</div></div>`).join('');
$('#gallery').onclick=e=>{const b=e.target.closest('[data-type]');if(!b)return;const t=types[+b.dataset.type];modal(`${portrait(t.id)}<p>${profiles[t.id][1]}</p><h2>${t.name} · ${code(t)}</h2><p>${t.english} / ${families[t.family].name}</p>${axes.map((a,i)=>`<p><b>${t.bits[i]?a.right:a.left}</b>：${a.detail[t.bits[i]]}</p>`).join('')}<p>这些是偏好组合的描述，不是能力或职业适配评价。</p>`);};
$('#start').onclick=()=>show('guide');$('#begin').onclick=()=>{show('quiz');render();};
const sizes=[44,36,28,20,28,36,44];
function render(){const scenario=scenarios[page],subset=questions.filter(q=>q.scenario===scenario.id);$('#scene').style.setProperty('--pos',page*20+'%')
$('#trail').innerHTML=scenarios.map((_,i)=>`<i class="${i<page?'past':i===page?'here':''}"></i>`).join('')
$('#quiz-title').textContent=scenario.title;$('#scenario-intro').textContent=scenario.intro;$('#page-label').textContent=`第 ${page+1} / ${scenarios.length} 段`;$('#question-list').innerHTML=subset.map(q=>`<fieldset id="q-${q.id}"><legend><span>${String(q.id+1).padStart(2,'0')}</span>${q.text}</legend><div class="endpoints"><span>${q.left}</span><span>${q.right}</span></div><div class="scale">${sizes.map((s,i)=>{const v=i-3,label=v===0?'两边差不多':`${v<0?'左':'右'}侧${['','轻微','较为','明显'][Math.abs(v)]}：${v<0?q.left:q.right}`;return `<label class="choice" title="${label}" style="--size:${s}px;--circle:${v<0?'#36857d':v>0?'#8160ae':'#9b9ca8'}"><input type="radio" name="q${q.id}" value="${v}" aria-label="${label}" ${answers[q.id]===v?'checked':''}><span class="orb"></span></label>`;}).join('')}</div><div class="scale-labels"><span>明显偏左</span><span>两边差不多</span><span>明显偏右</span></div></fieldset>`).join('');$('#previous').disabled=page===0;$('#next').textContent=page===scenarios.length-1?'查看探索性格 →':'下一页 →';$('#validation').textContent='';updateProgress();}
function updateProgress(){const n=answers.filter(Number.isInteger).length;$('#answered').textContent=`已回答 ${n} / ${questions.length}`;$('progress').max=questions.length;$('progress').value=n;}
$('#question-list').onchange=e=>{const i=+e.target.name.slice(1);answers[i]=+e.target.value;$('#q-'+i).classList.remove('missing');if($('#validation').textContent){const remaining=questions.filter(q=>q.scenario===scenarios[page].id&&!Number.isInteger(answers[q.id])).length;$('#validation').textContent=remaining?`还有 ${remaining} 道题未选择。`:'';}updateProgress();};
$('#question-list').addEventListener('click',e=>{
 if(!e.target.matches('input')||!e.detail||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const next=e.target.closest('fieldset').nextElementSibling
 if(next&&!next.querySelector(':checked')&&next.getBoundingClientRect().bottom>innerHeight)
  next.scrollIntoView({block:'center',behavior:'smooth'})
})
$('#question-list').onsubmit=e=>e.preventDefault();
$('#next').onclick=()=>{const missing=questions.filter(q=>q.scenario===scenarios[page].id).filter(q=>!Number.isInteger(answers[q.id]));if(missing.length){$('#validation').textContent=`还有 ${missing.length} 道题未选择。`;missing.forEach(q=>$('#q-'+q.id).classList.add('missing'));$('#q-'+missing[0].id).scrollIntoView({block:'center'});$('#q-'+missing[0].id+' input').focus({preventScroll:true});return;}if(page<scenarios.length-1){page++;render();window.scrollTo(0,0);$('#quiz-title').focus({preventScroll:true});}else finish();};
$('#previous').onclick=()=>{if(page>0){page--;render();window.scrollTo(0,0);}};
function finish(){scores=score(answers);ties={};if(scores.some(s=>s===0)){show('tie');$('#tie-list').innerHTML=scores.map((s,i)=>s===0?`<section><h3>${axes[i].name}</h3>${[0,1].map(b=>`<label><input type="radio" name="tie${i}" value="${b}"> ${b?axes[i].right:axes[i].left}：${axes[i].detail[b]}</label>`).join('')}</section>`:'').join('');$('#tie-finish').disabled=true;}else result();}
$('#tie-list').onchange=e=>{ties[+e.target.name.slice(3)]=+e.target.value;$('#tie-finish').disabled=!classify(scores,ties);};$('#tie-finish').onclick=()=>result();$('#tie-back').onclick=()=>{show('quiz');render();};
function result(){currentType=classify(scores,ties);if(!currentType)return;const t=currentType,f=families[t.family],c=clarity(scores);show('result');$('#result-card').style.setProperty('--accent',f.color);$('#result-card').style.setProperty('--bg',f.bg);$('#family-label').textContent=f.name;$('#result-title').textContent=t.name;$('#result-english').textContent=t.english;$('#result-code').textContent=code(t);$('#result-art').innerHTML=portrait(t.id);$('#reading').innerHTML=reading(t);$('#result-line').textContent=journey(t);$('#bars').innerHTML=axes.map((a,i)=>`<div class="bar-row"><div class="bar-label"><${scores[i]<0?'strong':'span'}>${a.left}</${scores[i]<0?'strong':'span'}><${scores[i]>0?'strong':'span'}>${a.right}</${scores[i]>0?'strong':'span'}></div><div class="track" role="img" aria-label="${a.name}：${scores[i]===0?'两端持平':(scores[i]<0?a.left:a.right)+'，偏离中点 '+Math.round(Math.abs(scores[i])*100)+'%'}" style="--position:${50+scores[i]*48}%"><b></b></div></div>`).join('');$('#clarity-value').textContent=c+'%';$('#clarity-note').textContent=scores.every(s=>s===0)?'四维均持平，角色仅依据补充选择生成。':scores.some(s=>s===0)?'部分偏好持平；代表角色参考了你的补充选择。':c<34?'两端都留有空间，相邻类型也可能与你相像。':'反映本次回答的偏向程度，不是能力或排名。';$('#insights').innerHTML=axes.map((a,i)=>`<div><h3>${letters[i][t.bits[i]]} · ${t.bits[i]?a.right:a.left}${scores[i]===0?'（两端持平）':''}</h3><p>${a.detail[t.bits[i]]}</p><p>换个角度试试：${a.tip[t.bits[i]]}</p></div>`).join('');$('#code-explanation').innerHTML=axes.map((a,i)=>`<p><b>${letters[i].join(' / ')}</b>：${a.left}（${words[i][0]}） / ${a.right}（${words[i][1]}）</p>`).join('');}
$('#restart').onclick=()=>{answers=Array(questions.length).fill(null);ties={};currentType=null;page=0;$('#action-status').textContent='';show('guide');};$('#browse').onclick=()=>{show('home');$('#gallery').scrollIntoView();};
$('#share').onclick=async()=>{const url=location.origin+location.pathname;try{if(navigator.share)await navigator.share({title:'探索性格测试',text:'你是哪一种探索者？',url});else{await navigator.clipboard.writeText(url);$('#action-status').textContent='测试链接已复制，不包含你的回答或结果。';}}catch(e){if(e.name!=='AbortError')$('#action-status').textContent='可以复制浏览器地址，分享这个测试。';}};
$('#save').onclick=async()=>{const t=currentType;if(!t)return;const button=$('#save');button.disabled=true;try{await document.fonts.ready;const c=document.createElement('canvas');c.width=1000;c.height=1200;const g=c.getContext('2d'),f=families[t.family];g.fillStyle='#fafbf7';g.fillRect(0,0,1000,1200);g.fillStyle=f.bg;g.beginPath();g.arc(845,230,320,0,Math.PI*2);g.fill();const text=(s,x,y,size,color='#283c40',weight=400)=>{g.fillStyle=color;g.font=`${weight} ${size}px "Microsoft YaHei",sans-serif`;g.fillText(s,x,y);};text('我的探索性格',65,77,24,f.color,600);text(f.name,65,154,23,f.color);text(t.name,65,220,53,'#283c40',700);text(t.english,65,267,24,'#7c8780');text(code(t),65,330,49,f.color,750);const im=new Image();im.src='assets/people.webp';await im.decode();
 const w=im.width/4,h=im.height/4;
 g.save();g.globalCompositeOperation='multiply';g.drawImage(im,t.id%4*w,Math.floor(t.id/4)*h,w,h,602,59,340,340);g.restore();const line=journey(t);g.fillStyle='#283c40';g.font='25px "Microsoft YaHei",sans-serif';let row='',yLine=452;for(const ch of line){if(g.measureText(row+ch).width>870){g.fillText(row,65,yLine);row='';yLine+=35;}row+=ch;}g.fillText(row,65,yLine);axes.forEach((a,i)=>{const y=535+i*112;text(a.left,65,y,26,scores[i]<0?f.color:'#768177');g.textAlign='right';text(a.right,935,y,26,scores[i]>0?f.color:'#768177');g.textAlign='left';g.fillStyle='#dee5da';g.fillRect(70,y+24,860,10);g.fillStyle='#a2ae9d';g.fillRect(499,y+18,2,22);g.fillStyle=f.color;g.beginPath();g.arc(500+scores[i]*420,y+29,12,0,Math.PI*2);g.fill();});text('平均偏向程度',65,1030,25);text(clarity(scores)+'%',704,1030,32,f.color,700);text(scores.every(s=>s===0)?'四维均持平，角色仅依据补充选择生成。':scores.some(s=>s===0)?'部分偏好持平；代表角色参考了补充选择。':'偏向程度不是能力、排名或统计置信度。',65,1077,22,'#7d887c');text('16Curiosity · V6.0   /   扫码开启探索之旅',65,1160,23,'#32675f');
 const pitch=4,side=(qr.length+8)*pitch;
 g.fillStyle='#fff';g.fillRect(985-side,1190-side,side,side)
 g.fillStyle='#102c2b';qr.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')g.fillRect(985-side+(x+4)*pitch,1190-side+(y+4)*pitch,pitch,pitch)}));const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error('png');const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=`探索性格-${code(t)}-${t.name}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);$('#action-status').textContent='结果卡已生成。';}catch{$('#action-status').textContent='保存未成功，可以直接截取上方结果卡。';}finally{button.disabled=false;}};
