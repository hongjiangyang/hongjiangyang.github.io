import {letter} from './letters.js?v=9.0'
import {axes,questions as harborBank,scenarios as harbor,makeBank,families,types,score,classify,typeCode} from './data.js?v=9.0';
const $=s=>document.querySelector(s);
import {profiles} from './profiles.js?v=6'
import {qr as lifeQR} from './qr.js?v=6'
const code=typeCode;
function portrait(id){
 return `<span class="portrait" aria-hidden="true" style="--x:${id%4*100/3}%;--y:${Math.floor(id/4)*100/3}%"></span>`
}
const marks=['✥','✧','⚙','◇']
const quotes='我出门散个步，带回十几个问题。|再小的足迹也有来处。|你的故事，让我看到了另一座城。|我们沿着同一条线索走走看。|两颗远星之间，也可以画一条线。|最后一块拼图，值得多等一会儿。|把你的想法系到我的线头上。|我们从哪里开始意见不同？|我想试试它还能做什么。|只改一点点，再来一遍。|谁想一起试试这个新玩法？|下一步，我们踩在哪里？|给这个点子装上一双翅膀吧。|让每个齿轮都找到它的位置。|一道光也能折出很多种可能。|把我们的想法搭成一座屋。'.split('|')
function toggleTrail(open){
 $('#trail').hidden=!open
 $('#page-label').setAttribute('aria-expanded',String(open))
}
$('#page-label').onclick=()=>toggleTrail($('#trail').hidden)

$('#trail').onclick=e=>{
 const b=e.target.closest('button')
 if(b&&!b.disabled){page=Number(b.dataset.stop);render();window.scrollTo(0,0)}
}
function cardLineFor(t){
 if(answers.filter(x=>x===0).length>=24)return '这次多选了中间，角色仅供参考。'
 if(answers.some(x=>answers.filter(y=>x===y).length>=30))return '多次选择同一位置，建议回看选项后再解读。'
 if(scores.some(x=>x===0))return '部分方向持平，角色参考了你的补充选择。'
 if(scores.every(x=>Math.abs(x)<=2/9))return '四个方向都靠近中点，你可以从多种角色里认识自己。'
 return '「'+quotes[t.id]+'」'
}
let answers=[],page=0,ties={},scores=[],currentType=null;
const sections=['home','guide','quiz','tie','result'];
function show(id){if(id!=="home")active=id;$("#switch").hidden=id==="home";sections.forEach(s=>$('#'+s).hidden=s!==id);window.scrollTo(0,0);}
function modal(content){$('#modal-content').innerHTML=content;$('#modal').showModal();}
$('#close-modal').onclick=()=>$('#modal').close();
$('#about').onclick=()=>modal(`<h2>关于测试</h2>
<p>遇到好奇的事，你喜欢先观察一会儿，还是动手试试？在六段故事里，跟着直觉选择，看看自己习惯怎样探索世界。</p>
<p>没有标准答案。结果仅供自我探索，不用于心理诊断。</p>
<p class="muted">回答不会上传，刷新或关闭页面后即清除。</p>`);
$('#gallery').innerHTML=families.map((f,i)=>`<div class="family-group" style="--accent:${f.color};--bg:${f.bg}"><h3 style="color:${f.color}">${marks[i]}　${f.name}</h3><p>${f.line}</p><div class="type-grid">${types.filter(t=>t.family===i).map(t=>`<button class="type-tile" data-type="${t.id}">${portrait(t.id)}<b>${t.name}</b><small>${code(t)}</small></button>`).join('')}</div></div>`).join('');
const associations={
 ROCB:['徐霞客','汪曾祺','迈克尔·佩林'],
 ROCF:['法布尔','理查德·道金斯','达尔文'],
 DOCB:['蒲松龄','陈晓卿','三毛'],
 DOCF:['柯南·道尔','肯·伯恩斯','阿加莎·克里斯蒂'],
 ROMB:['安徒生','宫崎骏','博尔赫斯'],
 ROMF:['开普勒','陶哲轩','拉马努金'],
 DOMB:['卡尔维诺','马友友','钱锺书'],
 DOMF:['玻尔','罗杰·彭罗斯','海森堡'],
 RECB:['马蒂斯','草间弥生','米罗'],
 RECF:['齐白石','郎朗','葛饰北斋'],
 DECB:['卓别林','周星驰','巴斯特·基顿'],
 DECF:['弗雷德·阿斯泰尔','申雪','金杰·罗杰斯'],
 REMB:['达·芬奇','詹姆斯·戴森','尼古拉·特斯拉'],
 REMF:['巴赫','高德纳','巴贝奇'],
 DEMB:['乔治·梅里爱','蔡国强','沃尔特·迪士尼'],
 DEMF:['高迪','诺曼·福斯特','扎哈·哈迪德']
}
$('#gallery').onclick=e=>{const b=e.target.closest('[data-type]');if(!b)return;const t=types[+b.dataset.type];modal(`${portrait(t.id)}<p>「${quotes[t.id]}」</p><p>${profiles[t.id][1]}</p><h2>${t.name} · ${code(t)}</h2><p>${t.english} / ${families[t.family].name}</p><p class="associations">让人想起　${associations[code(t)].map(name=>`<span>${name}</span>`).join(" · ")}</p>${axes.map((a,i)=>`<p><b>${t.bits[i]?a.right:a.left}</b>：${a.detail[t.bits[i]]}</p>`).join('')}<p>这些是偏好组合的描述，不是能力或职业适配评价。</p>`);};
$('#start').onclick=resume;$('#begin').onclick=()=>{show('quiz');render();};
const sizes=[36,30,24,18,24,30,36];
function render(){toggleTrail(false);const scenario=scenarios[page],subset=questions.filter(q=>q.scenario===scenario.id);$('#scene').style.setProperty('--pos',page*20+'%')
$('#trail').innerHTML=scenarios.map((_,i)=>`<button type="button" data-stop="${i}" ${i>=page?"disabled":""} class="${i<page?"past":i===page?"here":""}"><b>${i<page?"✓":i+1}</b>${places[i]}</button>`).join('')
$('#quiz-title').textContent=scenario.title;$('#scenario-intro').textContent=scenario.intro;$('#page-label').textContent=`${modes[mode].name} · ${page+1}/6 ▾`;$('#question-list').innerHTML=subset.map(q=>`<fieldset id="q-${q.id}"><legend><span>${String(q.id+1).padStart(2,'0')}</span>${q.text}</legend><div class="endpoints"><span>${q.left}</span><span>${q.right}</span></div><div class="scale">${sizes.map((s,i)=>{const v=i-3,label=v===0?'两边差不多':`${v<0?'左':'右'}侧${['','轻微','较为','明显'][Math.abs(v)]}：${v<0?q.left:q.right}`;return `<label class="choice" title="${label}" style="--size:${s}px;--circle:${v<0?'#36857d':v>0?'#8160ae':'#9b9ca8'}"><input type="radio" name="q${q.id}" value="${v}" aria-label="${label}" ${answers[q.id]===v?'checked':''}><span class="orb"></span></label>`;}).join('')}</div><div class="scale-labels"><span>偏左</span><span>两边差不多</span><span>偏右</span></div></fieldset>`).join('');$('#previous').disabled=page===0;$('#next').textContent=page===scenarios.length-1?'查看探索性格 →':'下一页 →';$('#validation').textContent='';updateProgress();}
function updateProgress(){const n=answers.filter(Number.isInteger).length;$('#answered').textContent=`${n} / ${questions.length}`;$('progress').max=questions.length;$('progress').value=n;}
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
function result(){currentType=classify(scores,ties);if(!currentType)return;const t=currentType,f=families[t.family];show('result');$('#result-card').style.setProperty('--accent',f.color);$('#result-card').style.setProperty('--bg',f.bg);$('#family-label').textContent=f.name;$('#result-title').textContent=t.name;$('#result-english').textContent=t.english;$('#result-code').textContent=code(t);$('#result-art').innerHTML=portrait(t.id);$('#result-line').textContent=cardLineFor(t);$('#bars').innerHTML=axes.map((a,i)=>`<div class="bar-row"><div class="bar-label"><${scores[i]<0?'strong':'span'}>${a.left}</${scores[i]<0?'strong':'span'}><${scores[i]>0?'strong':'span'}>${a.right}</${scores[i]>0?'strong':'span'}></div><div class="track" role="img" aria-label="${a.name}：${scores[i]===0?'两端持平':(scores[i]<0?a.left:a.right)+'，偏离中点 '+Math.round(Math.abs(scores[i])*100)+'%'}" style="--position:${50+scores[i]*48}%"><b></b></div></div>`).join('');const [note,prompt]=letter(t,scores,answers,mode)
 $('#reflection').textContent=note
 $('#invitation').textContent=prompt
 $('#other').textContent='前往'+modes[mode==='life'?'harbor':'life'].name+' →'
}
$('#revise').onclick=()=>{$('#action-status').textContent='';page=0;show('quiz');render()};$('#restart').onclick=()=>{answers=Array(questions.length).fill(null);ties={};currentType=null;page=0;$('#action-status').textContent='';show('guide');};
$('#share').onclick=async()=>{const url=location.origin+location.pathname+(mode==="harbor"?"?mode=harbor":"");try{if(navigator.share)await navigator.share({title:'16Curiosity · '+modes[mode].name,text:'你是哪一种探索者？',url});else{await navigator.clipboard.writeText(url);$('#action-status').textContent='测试链接已复制，不包含你的回答或结果。';}}catch(e){if(e.name!=='AbortError')$('#action-status').textContent='可以复制浏览器地址，分享这个测试。';}};
$('#save').onclick=async()=>{const t=currentType;if(!t)return;const mode=document.body.dataset.mode,cardLine=cardLineFor(t),cardScores=[...scores];const button=$('#save');button.disabled=true;try{await document.fonts.ready;const c=document.createElement('canvas');c.width=1000;c.height=1480
 const g=c.getContext('2d'),f=families[t.family]
 const wash=g.createLinearGradient(0,0,0,c.height)
 wash.addColorStop(0,f.bg);wash.addColorStop(.72,'#fffdf7')
 g.fillStyle=wash;g.fillRect(0,0,c.width,c.height)
 g.strokeStyle=f.color+'44';g.strokeRect(32,32,936,1416)
 function text(str,x,y,size,color='#203c37',family='sans-serif'){
  g.fillStyle=color;g.font=size+'px '+family;g.fillText(str,x,y,850)
 }
 text('✳  16Curiosity',76,98,29,f.color)
 g.textAlign='right';text(modes[mode].name,924,98,26,f.color)
 const im=new Image();im.src='assets/crew7.webp';await im.decode()
 g.save();g.globalCompositeOperation='multiply'
 const w=im.width/4,h=im.height/4
 g.drawImage(im,t.id%4*w,Math.floor(t.id/4)*h,w,h,285,123,430,430);g.restore()
 g.textAlign='center'
 text(t.name,500,632,62,'#203c37','serif')
 text(t.english+'   ·   '+code(t),500,685,30,f.color,'Georgia,serif')
 text(cardLine,500,768,33,f.color,'serif')
 axes.forEach((a,i)=>{
  const y=864+i*103
  g.textAlign='left';text(a.left,102,y,26,cardScores[i]<0?f.color:'#687871')
  g.textAlign='right';text(a.right,898,y,26,cardScores[i]>0?f.color:'#687871')
  g.fillStyle='#dee5da';g.fillRect(104,y+24,792,5)
  g.fillStyle='#a2ae9d';g.fillRect(499,y+16,2,21)
  g.fillStyle=f.color;g.beginPath();g.arc(500+cardScores[i]*380,y+26,10,0,Math.PI*2);g.fill()
 })
 g.textAlign='left';text(f.name+'   /   V9.0',100,1315,26,f.color)
 text('扫码开始探索',100,1370,23,'#687871')
 const qr=mode==="harbor"?harborQR:lifeQR,pitch=4,side=(qr.length+8)*pitch;
 g.fillStyle='#fff';g.fillRect(940-side,1420-side,side,side)
 g.fillStyle='#102c2b';qr.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')g.fillRect(940-side+(x+4)*pitch,1420-side+(y+4)*pitch,pitch,pitch)}));const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error('png');const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=`${modes[mode].name}-${code(t)}-${t.name}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);$('#action-status').textContent='结果卡已生成。';}catch{$('#action-status').textContent='保存未成功，可以直接截取上方结果卡。';}finally{button.disabled=false;}};

import {life} from './life.js?v=9.0'
import {harborQR} from './harbor-qr.js?v=9.0'
const modes={
 life:{name:'生活探索篇',places:['街巷','咖啡','画展','料理','星空','写信'],scenes:life,bank:makeBank(life),intro:'从清晨的街巷，到夜晚的星空。'},
 harbor:{name:'海港奇遇篇',places:['书店','相册','铜盒','街巷','阁楼','信笺'],scenes:harbor,bank:harborBank,intro:'循着消失的鼓声，解开小城的谜。'}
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
 $('#result-card .eyebrow').textContent='16Curiosity　·　'+m.name
 $('#action-status').textContent=''
 const url=new URL(location.href)
 if(key==='harbor')url.searchParams.set('mode',key)
 else url.searchParams.delete('mode')
 history.replaceState(null,'',url)
 home()
}
function home(){
 show('home')
 $('#revise').hidden=active!=='result'
 const n=answers.filter(Number.isInteger).length
 $('#start').textContent=active==='result'?'查看探索卡 →':n?'继续'+modes[mode].name+' · '+n+'/36 →':'开始探索 →'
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

$('#other').onclick=()=>{
 choose(mode==='life'?'harbor':'life')
 resume()
}
