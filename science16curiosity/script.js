import {axes,questions as harborBank,scenarios as harbor,makeBank,families,types,score,classify,clarity,journey,endpointLetters,endpointWords,typeCode} from './data.js?v=8.0';
const $=s=>document.querySelector(s), letters=endpointLetters,words=endpointWords;
import {profiles} from './profiles.js?v=6'
import {qr as lifeQR} from './qr.js?v=6'
const code=typeCode;
function portrait(id){
 return `<span class="portrait" aria-hidden="true" style="--x:${id%4*100/3}%;--y:${Math.floor(id/4)*100/3}%"></span>`
}
const marks=['✥','✧','⚙','◇']
const quotes='我出门散个步，带回十几个问题。|再小的足迹也有来处。|你的故事，让我看到了另一座城。|我们沿着同一条线索走走看。|两颗远星之间，也可以画一条线。|最后一块拼图，值得多等一会儿。|把你的想法系到我的线头上。|我们从哪里开始意见不同？|我想试试它还能做什么。|只改一点点，再来一遍。|谁想一起试试这个新玩法？|下一步，我们踩在哪里？|给这个点子装上一双翅膀吧。|让每个齿轮都找到它的位置。|一道光也能折出很多种可能。|把我们的想法搭成一座屋。'.split('|')
const method=`<p>两篇共用四维和角色，按各自的回答独立计分。题目不同，分数不宜直接比较。</p><p>这里描述你在六段故事里怎样探索，不测好奇心强弱、智力或大脑特征。四维与题库为原创，尚未经独立样本信效度验证，不用于筛选或诊断。</p>
${axes.map(a=>`<p><b>${a.name}</b>　${a.left} ↔ ${a.right}</p>`).join('')}
<p>每维 9 题，按偏好方向统一换算为 −3 至 +3，相加后除以 27。四维离中点距离的平均值表示平均偏向程度。正负组合对应 16 个角色，零分用补选确定角色，原分不变。</p>
<p>距中点不超过 6 分提示相邻角色。同一位置选满 30 次或中间选满 24 次会出现提醒。这些是阅读辅助规则，未经常模校准。没有标准答案，回答仅保存在当前页面。</p>`
$('#method').innerHTML=method
$('#trail').onclick=e=>{
 const b=e.target.closest('button')
 if(b&&!b.disabled){page=Number(b.dataset.stop);render();window.scrollTo(0,0)}
}
function warning(){
 const mid=answers.filter(x=>x===0).length
 if(mid>=24)return '至少三分之二的回答在中间，方向信息有限。建议先看选择记录，角色仅供参考。'
 if(answers.some(x=>answers.filter(y=>x===y).length>=30))return '至少 30 题选在同一位置。左右含义会变化，请回看选项后再解读角色。'
 if(scores.every(x=>Math.abs(x)<=2/9))return '四维都靠近中点，暂时没有突出的方向。你可以比较多个角色。'
 return ''
}
function summary7(t){
 return warning()|| (scores.some(x=>Math.abs(x)<=2/9)?'部分维度接近中点。以下是参考角色的心声。':'本次最接近的角色说')+' 「'+quotes[t.id]+'」'
}
function evidence(t){
 const strong=axes.flatMap((a,i)=>Math.abs(scores[i])>2/9?[scores[i]<0?a.left:a.right]:[])
 const focus=strong.length&&!warning()?'这次较明显的方向是「'+strong.join('」「')+'」。'+(strong.length<4?'其余维度更靠近中点。':''):'建议先比较每个情境的选择，再读角色手记。'
 return '<p>'+focus+'</p><p>以下按选项含义统计。每维列出两端和中间的次数，优先展示不同方向的选择。次数不包含偏好强度。</p>'+axes.map((a,i)=>{
 const rows=questions.filter(q=>q.axis===i).map(q=>({q,v:answers[q.id]*q.sign}))
 const neg=rows.filter(r=>r.v<0),pos=rows.filter(r=>r.v>0),mid=9-neg.length-pos.length
 const picks=[neg[0],pos[0]].filter(Boolean)
 if(mid&&picks.length<2)picks.push(rows.find(r=>r.v===0))
 const pattern=mid===9?'这九题都选在中间。':neg.length&&pos.length?'不同题目中，你选过两个方向。':mid?'除中间外，你的选择都朝同一方向。':'九次选择都朝同一方向。'
 return `<article class="record"><h3>${a.name} · ${scores[i]===0?'持平':(scores[i]<0?a.left:a.right)+' '+Math.abs(Math.round(scores[i]*27))+'/27'}</h3>
 <small>${a.left} ${neg.length}　中间 ${mid}　${a.right} ${pos.length}</small>
 <p>${pattern}</p>${picks.map(({q,v})=>`<p class="example">第 ${q.id+1} 题 · ${scenarios[q.scenario].title}<br>${q.text}<br><b>${v===0?'两边差不多':(Math.abs(v)===1?'略偏向':Math.abs(v)===2?'较偏向':'明显偏向')+'「'+(answers[q.id]<0?q.left:q.right)+'」'}</b></p>`).join('')}</article>`
 }).join('')
}
function reading(t){
 const [,line,story,blind,challenge]=profiles[t.id]

 const neighbors=axes.flatMap((axis,i)=>{
  if(Math.abs(scores[i])>2/9)return []
  const other=types.find(o=>o.bits.every((bit,k)=>bit===(k===i?1-t.bits[k]:t.bits[k])))
  return [`<li>如果「${axis.name}」换到另一侧，你可以看看 <b>${other.name}</b>（${code(other)}）。</li>`]
 })
 const middle=answers.filter(v=>v===0).length
 const mixed=axes.filter((_,i)=>{
  const responses=questions.filter(q=>q.axis===i).map(q=>answers[q.id]*q.sign)
  return responses.some(v=>v<0)&&responses.some(v=>v>0)
 })
 return `${evidence(t)}<h3>角色手记 · ${t.name}</h3><p>以下是角色故事，看看哪些地方符合你，哪些地方不同。</p><h2>${line}</h2><p>${mode==='life'?lifeStories[t.id]:story}</p><h3>容易错过的地方</h3><p>${blind}</p>
 <div class="challenge"><b>今天的好奇心挑战</b><p>${challenge}</p></div>
 <h3>回看你的 36 次选择</h3><p>你有 ${middle} 次选择了“两边差不多”。${mixed.length?'在'+mixed.map(a=>a.name).join('、')+'上，你也曾在不同题目中分别偏向两端。':'其余回答在各维度内没有同时偏向两端。'}</p>
 ${neighbors.length?'<h3>离你很近的另一种可能</h3><p>以下维度的得分接近中点。这里用偏离不超过 6 分（满分 27 分）作为阅读提示。</p><ul>'+neighbors.join('')+'</ul>':''}
 <details class="method"><summary>把探索带回日常 · 七天练习</summary><ol>${[challenge,...axes.map((a,i)=>a.tip[t.bits[i]]),"和朋友交换一个对同一件事的不同解释。","回看一周，记下哪次换个做法带来了新发现。"].map(x=>`<li>${x}</li>`).join("")}</ol></details><h3>四个维度，四种练习</h3>`
}
let answers=[],page=0,ties={},scores=[],currentType=null;
const sections=['home','guide','quiz','tie','result'];
function show(id){if(id!=="home")active=id;$("#switch").hidden=id==="home";sections.forEach(s=>$('#'+s).hidden=s!==id);window.scrollTo(0,0);}
function modal(content){$('#modal-content').innerHTML=content;$('#modal').showModal();}
$('#close-modal').onclick=()=>$('#modal').close();
$('#about').onclick=()=>modal(`<h2>关于探索性格测试</h2><p>任选一篇，用 6 段故事中的 36 个选择，描绘四组探索偏好。16 个角色只是便于理解和交流的描述，没有优劣，也不代表固定身份。</p><p></p>${method}<p>插画使用 AI 生成。</p><p>不要求填写身份信息；不上传回答，不使用分析或追踪工具。答题仅在当前页面内存中计算，刷新或关闭后清除。本测试不收集反馈。托管平台可能保留常规访问日志。</p>`);
$('#gallery').innerHTML=families.map((f,i)=>`<div class="family-group" style="--accent:${f.color};--bg:${f.bg}"><h3 style="color:${f.color}">${marks[i]}　${f.name}</h3><p>${f.line}</p><div class="type-grid">${types.filter(t=>t.family===i).map(t=>`<button class="type-tile" data-type="${t.id}">${portrait(t.id)}<b>${t.name}</b><small>${code(t)}</small></button>`).join('')}</div></div>`).join('');
$('#gallery').onclick=e=>{const b=e.target.closest('[data-type]');if(!b)return;const t=types[+b.dataset.type];modal(`${portrait(t.id)}<p>「${quotes[t.id]}」</p><p>${profiles[t.id][1]}</p><h2>${t.name} · ${code(t)}</h2><p>${t.english} / ${families[t.family].name}</p>${axes.map((a,i)=>`<p><b>${t.bits[i]?a.right:a.left}</b>：${a.detail[t.bits[i]]}</p>`).join('')}<p>这些是偏好组合的描述，不是能力或职业适配评价。</p>`);};
$('#start').onclick=resume;$('#begin').onclick=()=>{show('quiz');render();};
const sizes=[44,36,28,20,28,36,44];
function render(){const scenario=scenarios[page],subset=questions.filter(q=>q.scenario===scenario.id);$('#scene').style.setProperty('--pos',page*20+'%')
$('#trail').innerHTML=scenarios.map((_,i)=>`<button type="button" data-stop="${i}" ${i>=page?"disabled":""} class="${i<page?"past":i===page?"here":""}"><b>${i<page?"✓":i+1}</b>${places[i]}</button>`).join('')
$('#quiz-title').textContent=scenario.title;$('#scenario-intro').textContent=scenario.intro;$('#page-label').textContent=`${modes[mode].name} · ${page+1}/6`;$('#question-list').innerHTML=subset.map(q=>`<fieldset id="q-${q.id}"><legend><span>${String(q.id+1).padStart(2,'0')}</span>${q.text}</legend><div class="endpoints"><span>${q.left}</span><span>${q.right}</span></div><div class="scale">${sizes.map((s,i)=>{const v=i-3,label=v===0?'两边差不多':`${v<0?'左':'右'}侧${['','轻微','较为','明显'][Math.abs(v)]}：${v<0?q.left:q.right}`;return `<label class="choice" title="${label}" style="--size:${s}px;--circle:${v<0?'#36857d':v>0?'#8160ae':'#9b9ca8'}"><input type="radio" name="q${q.id}" value="${v}" aria-label="${label}" ${answers[q.id]===v?'checked':''}><span class="orb"></span></label>`;}).join('')}</div><div class="scale-labels"><span>明显偏左</span><span>两边差不多</span><span>明显偏右</span></div></fieldset>`).join('');$('#previous').disabled=page===0;$('#next').textContent=page===scenarios.length-1?'查看探索性格 →':'下一页 →';$('#validation').textContent='';updateProgress();}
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
function finish(){scores=score(answers,questions);ties={};if(scores.some(s=>s===0)){show('tie');$('#tie-list').innerHTML=scores.map((s,i)=>s===0?`<section><h3>${axes[i].name}</h3>${[0,1].map(b=>`<label><input type="radio" name="tie${i}" value="${b}"> ${b?axes[i].right:axes[i].left}：${axes[i].detail[b]}</label>`).join('')}</section>`:'').join('');$('#tie-finish').disabled=true;}else result();}
$('#tie-list').onchange=e=>{ties[+e.target.name.slice(3)]=+e.target.value;$('#tie-finish').disabled=!classify(scores,ties);};$('#tie-finish').onclick=()=>result();$('#tie-back').onclick=()=>{show('quiz');render();};
function result(){currentType=classify(scores,ties);if(!currentType)return;const t=currentType,f=families[t.family],c=clarity(scores);show('result');$('#notice').textContent=warning();$('#result-card').style.setProperty('--accent',f.color);$('#result-card').style.setProperty('--bg',f.bg);$('#family-label').textContent=f.name;$('#result-title').textContent=t.name;$('#result-english').textContent=t.english;$('#result-code').textContent=code(t);$('#result-art').innerHTML=portrait(t.id);$('#reading').innerHTML=reading(t);$('#result-line').textContent=warning()?'角色手记仅供对照，补选不改变四维分数。':summary7(t);$('#bars').innerHTML=axes.map((a,i)=>`<div class="bar-row"><div class="bar-label"><${scores[i]<0?'strong':'span'}>${a.left}</${scores[i]<0?'strong':'span'}><${scores[i]>0?'strong':'span'}>${a.right}</${scores[i]>0?'strong':'span'}></div><div class="track" role="img" aria-label="${a.name}：${scores[i]===0?'两端持平':(scores[i]<0?a.left:a.right)+'，偏离中点 '+Math.round(Math.abs(scores[i])*100)+'%'}" style="--position:${50+scores[i]*48}%"><b></b></div></div>`).join('');$('#clarity-value').textContent=c+'%';$('#clarity-note').textContent=scores.every(s=>s===0)?'四维均持平，角色仅依据补充选择生成。':scores.some(s=>s===0)?'部分偏好持平；代表角色参考了你的补充选择。':c<34?'两端都留有空间，相邻类型也可能与你相像。':'反映本次回答的偏向程度，不是能力或排名。';$('#insights').innerHTML=axes.map((a,i)=>`<div><h3>${letters[i][t.bits[i]]} · ${t.bits[i]?a.right:a.left}${scores[i]===0?'（两端持平）':''}</h3><p>${Math.abs(scores[i])<=2/9?"这次两端得分接近，可以分别试试两种方式。":a.detail[t.bits[i]]}</p><p>换个角度试试：${a.tip[t.bits[i]]}</p></div>`).join('');$('#code-explanation').innerHTML=axes.map((a,i)=>`<p><b>${letters[i].join(' / ')}</b>：${a.left}（${words[i][0]}） / ${a.right}（${words[i][1]}）</p>`).join('');}
$('#revise').onclick=()=>{$('#action-status').textContent='';page=0;show('quiz');render()};$('#restart').onclick=()=>{answers=Array(questions.length).fill(null);ties={};currentType=null;page=0;$('#action-status').textContent='';show('guide');};$('#browse').onclick=()=>{home();$('#gallery').scrollIntoView();};
$('#share').onclick=async()=>{const url=location.origin+location.pathname+(mode==="harbor"?"?mode=harbor":"");try{if(navigator.share)await navigator.share({title:'16Curiosity · '+modes[mode].name,text:'你是哪一种探索者？',url});else{await navigator.clipboard.writeText(url);$('#action-status').textContent='测试链接已复制，不包含你的回答或结果。';}}catch(e){if(e.name!=='AbortError')$('#action-status').textContent='可以复制浏览器地址，分享这个测试。';}};
$('#save').onclick=async()=>{const mode=document.body.dataset.mode,cardLine=summary7(currentType),cardScores=[...scores];const t=currentType;if(!t)return;const button=$('#save');button.disabled=true;try{await document.fonts.ready;const c=document.createElement('canvas');c.width=1000;c.height=1200;const g=c.getContext('2d'),f=families[t.family];g.fillStyle='#fafbf7';g.fillRect(0,0,1000,1200);g.fillStyle=f.bg;g.beginPath();g.arc(845,230,320,0,Math.PI*2);g.fill();const text=(s,x,y,size,color='#283c40',weight=400)=>{g.fillStyle=color;g.font=`${weight} ${size}px "Microsoft YaHei",sans-serif`;g.fillText(s,x,y);};text(modes[mode].name+' · 参考角色',65,77,24,f.color,600);text(f.name,65,154,23,f.color);text(t.name,65,220,53,'#283c40',700);text(t.english,65,267,24,'#7c8780');text(code(t),65,330,49,f.color,750);const im=new Image();im.src='assets/crew7.webp';await im.decode();
 const w=im.width/4,h=im.height/4;
 g.save();g.globalCompositeOperation='multiply';g.drawImage(im,t.id%4*w,Math.floor(t.id/4)*h,w,h,602,59,340,340);g.restore();const line=cardLine;g.fillStyle='#283c40';g.font='25px "Microsoft YaHei",sans-serif';let row='',yLine=452;for(const ch of line){if(g.measureText(row+ch).width>870){g.fillText(row,65,yLine);row='';yLine+=35;}row+=ch;}g.fillText(row,65,yLine);axes.forEach((a,i)=>{const y=535+i*112;text(a.left,65,y,26,cardScores[i]<0?f.color:'#768177');g.textAlign='right';text(a.right,935,y,26,cardScores[i]>0?f.color:'#768177');g.textAlign='left';g.fillStyle='#dee5da';g.fillRect(70,y+24,860,10);g.fillStyle='#a2ae9d';g.fillRect(499,y+18,2,22);g.fillStyle=f.color;g.beginPath();g.arc(500+cardScores[i]*420,y+29,12,0,Math.PI*2);g.fill();});text('平均偏向程度',65,1030,25);text(clarity(cardScores)+'%',704,1030,32,f.color,700);text(cardScores.every(s=>s===0)?'四维均持平，角色仅依据补充选择生成。':cardScores.some(s=>s===0)?'部分偏好持平；代表角色参考了补充选择。':'偏向程度不是能力、排名或统计置信度。',65,1077,22,'#7d887c');text('16Curiosity · V8.0   /   扫码开启探索之旅',65,1160,23,'#32675f');
 const qr=mode==="harbor"?harborQR:lifeQR,pitch=4,side=(qr.length+8)*pitch;
 g.fillStyle='#fff';g.fillRect(985-side,1190-side,side,side)
 g.fillStyle='#102c2b';qr.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')g.fillRect(985-side+(x+4)*pitch,1190-side+(y+4)*pitch,pitch,pitch)}));const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error('png');const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=`${modes[mode].name}-${code(t)}-${t.name}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);$('#action-status').textContent='结果卡已生成。';}catch{$('#action-status').textContent='保存未成功，可以直接截取上方结果卡。';}finally{button.disabled=false;}};

import {life,lifeStories} from './life.js?v=8.0'
import {harborQR} from './harbor-qr.js?v=8.0'
const modes={
 life:{name:'生活探索篇',places:['街巷','咖啡','画展','料理','星空','写信'],scenes:life,bank:makeBank(life),intro:'逛小巷、听故事、调一碗酱，在平常的一天里发现自己的好奇心。'},
 harbor:{name:'海港奇遇篇',places:['书店','相册','铜盒','街巷','阁楼','信笺'],scenes:harbor,bank:harborBank,intro:'从书店里消失的鼓声出发，追踪照片、铜盒和一封未写完的信。'}
}
let mode,questions,scenarios,places,active='home'
const drafts={}
function choose(key){
 if(mode===key)return
 if(mode)drafts[mode]={answers,page,ties,scores,currentType,step:active}
 mode=key
 const m=modes[key], d=drafts[key]
 questions=m.bank
 scenarios=m.scenes
 places=m.places
 answers=d?.answers??Array(questions.length).fill(null)
 page=d?.page??0
 ties=d?.ties??{}
 scores=d?.scores??[]
 currentType=d?.currentType??null
 active=d?.step??'guide'
 document.body.dataset.mode=mode
 for(const b of document.querySelectorAll('[data-choice]'))b.setAttribute('aria-pressed',String(b.dataset.choice===key))
 $('#pitch').textContent=m.intro
 $('#guide .eyebrow').textContent=m.name+' · 开始之前'
 $('#tie .eyebrow').textContent=m.name+' · 最后，听听你的直觉'
 $('#result-card .eyebrow').textContent=m.name+' · 参考角色'
 $('#action-status').textContent=''
 const url=new URL(location.href)
 if(key==='harbor')url.searchParams.set('mode',key)
 else url.searchParams.delete('mode')
 history.replaceState(null,'',url)
 home()
}
function home(){
 show('home')
 const n=answers.filter(Number.isInteger).length
 $('#start').textContent=active==='result'?'回到我的报告 →':n?'继续'+modes[mode].name+' · '+n+'/36 →':'开始'+modes[mode].name+' ↗'
}
function resume(){
 if(active==='result')return result()
 if(active==='tie'){
  const saved={...ties}
  finish()
  for(const [i,v] of Object.entries(saved))$('#tie-list input[name="tie'+i+'"][value="'+v+'"]').click()
  return
 }
 show(active)
 if(active==='quiz')render()
}
$('#switch').onclick=home
for(const b of document.querySelectorAll('[data-choice]'))b.onclick=()=>choose(b.dataset.choice)
choose(new URLSearchParams(location.search).get('mode')==='harbor'?'harbor':'life')
