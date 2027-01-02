(()=>{
'use strict'
let ctx, tree, info, actions, status, layers, search, dialog, focus, pending, byId, children
const original=new Set()
const styles={mouse:Object.create(null),human:Object.create(null)}
const el=(tag,text,cls)=>{
 const n=document.createElement(tag)
 if(text!=null)n.textContent=text
 if(cls)n.className=cls
 return n
}
function button(name,fn,title=name){
 const b=el('button',name)
 b.title=title
 b.onclick=async()=>{try{await fn()}catch(error){tell(error.message)}}
 return b
}
let timer,preferred='local'
function tell(text){
 clearTimeout(timer)
 status.textContent=text
 timer=setTimeout(()=>status.textContent='',6000)
}
const palette=['#4cd6bd','#ffa65f','#879cff','#eb78ad','#f2da71','#78caff']
const styleMap=()=>styles[ctx.species]
function paint(){
 if(ctx.mode!=='regions')return
 ctx.api.style(styleMap())
 document.querySelectorAll('.stage-foot span').forEach((node,i)=>{
   const opt=styleMap()[ctx.selected[i]?.key]
   const dot=node.querySelector('b')
   if(dot)dot.style.background=opt?.color||''
   node.style.opacity=opt?.visible===false?'.38':'1'
 })
}
window.resetAtlasStyle=()=>{
 if(!ctx)return
 original.add(ctx.species)
 styles[ctx.species]=Object.create(null)
 paint();renderLayers()
}
function renderLayers(){
 layers.replaceChildren()
 if(ctx.mode!=='regions'){
   const source=el('select')
   source.id='projection-source'
   source.style.cssText='width:100%;padding:8px;background:var(--bg);color:var(--text);margin:8px 0'
   source.setAttribute('aria-label','Projection data source')
   for(const [value,label] of [['local','Local atlas · default'],['auto','Auto · live first'],['live','Allen live only'],['saved','Saved data only']]){
    source.add(new Option(label,value))
   }
   source.value=preferred
   source.onchange=()=>preferred=source.value
   layers.append(el('h3','Projection data'),source)
   const refresh=button('Refresh from Allen',()=>{
    const submit=document.querySelector('.connection-load')
    if(!submit||submit.disabled)return tell('Choose an experiment first.')
    // The original query handler reads the selector before the async fetch.
    source.value='live'
    try{submit.click()}finally{source.value=preferred}
   },'Query Allen for the current experiment and save a copy in this browser')
   layers.append(refresh)
   const result=ctx.connection
   if(result)layers.append(el('p','Displayed · '+result.experiment.id+' · '+result.targets.length+' targets'),el('h3',result.dataSource),el('p',new Date(result.retrieved).toISOString().slice(0,19).replace('T',' ')+' UTC'))
   layers.append(el('p','Local atlas reads the published snapshot. Refresh queries Allen once. Saved data uses browser updates first. CSV exports the displayed result.'))
   return
 }
 const line=el('div',null,'wb-row')
 line.append(el('h3','Layers · '+ctx.selected.length),button('Palette',()=>{
   ctx.selected.forEach((r,i)=>getStyle(r).color=palette[i%palette.length])
   paint();renderLayers()
 }),button('Reset',window.resetAtlasStyle))
 layers.append(line)
 if(!ctx.selected.length)layers.append(el('p','Select regions in the directory to add layers.'))
 ctx.selected.forEach((r,i)=>{
  const row=el('div',null,'wb-layer'),opt=getStyle(r)
  const color=el('input')
  color.type='color';color.value=opt.color||palette[i%palette.length]
  color.title=opt.color?'Custom color':'Original gradient · choose a solid color'
  color.setAttribute('aria-label',r.label+' color')
  color.onchange=()=>{opt.color=color.value;paint()}
  const top=el('div',null,'wb-row')
  top.append(color,button(r.label,()=>inspect(r),r.name),button(opt.visible?'Hide':'Show',()=>{
   opt.visible=!opt.visible;paint();renderLayers()
  }),button('×',()=>load(ctx.selected.filter(item=>item!==r)),'Remove '+r.label))
  row.append(top)
  for(const key of ['opacity','glow']){
   const label=el('label',key==='opacity'?'Opacity':'Glow ×'),slider=el('input'),val=el('output',opt[key]+'%')
   slider.type='range';slider.max=key==='opacity'?100:200;slider.value=opt[key]
   slider.oninput=()=>val.textContent=slider.value+'%'
   slider.onchange=()=>{opt[key]=+slider.value;paint()}
   label.append(slider,val);row.append(label)
  }
  layers.append(row)
 })
}
function getStyle(r){
 return styleMap()[r.key]??={color:original.has(ctx.species)?null:palette[ctx.selected.indexOf(r)%palette.length],opacity:100,glow:100,visible:true}
}
function inspect(r,side=''){
 focus=r
 info.replaceChildren()
 if(!r)return
 const path=r.ancestors.map(id=>byId.get(id)?.label||id)
 if(ctx.species==='human')path.reverse()
 info.append(el('small',path.join(' › ')||'Atlas directory'),el('h3',r.label+' · '+r.name),
 el('p',(r.atlasId?'ID '+r.atlasId:'Composite')+(side?' · '+side:'')+' · '+(r.available?r.ids.length+' mesh IDs':'No surface available')))
 if(r.ids.length>1)info.append(el('small','Includes '+r.ids.map(id=>byId.get(id)?.label||id).join(', ')))
 if(ctx.mode==='regions'&&r.available)info.append(button('Isolate',()=>load([r])))
 if(ctx.mode==='regions'&&children.has(r.atlasId))info.append(button('Select children',()=>{
  const items=children.get(r.atlasId).filter(x=>x.available)
  if(items.length)load(items);else tell('No direct children with a mesh')
 }))
}
function load(items){
 if(ctx.busy||ctx.mode!=='regions')return
 if(items.length>24&&!confirm('Load '+items.length+' regions? This may use considerable memory.'))return
 return ctx.load(items)
}
const opened=new Set()
function directory(){
 const term=search.value.trim().toLowerCase()
 tree.replaceChildren()
 function add(r,depth){
  const kids=children.get(r.atlasId),row=el('div',null,'wb-node')
  const open=opened.has(r.key)
  row.style.paddingLeft=Math.min(depth*10,90)+'px'
  const arrow=button(kids&&!term?(open?'−':'+'):'·',()=>{
   if(open)opened.delete(r.key);else opened.add(r.key)
   directory()
  },'Toggle '+r.label)
  arrow.disabled=!kids||!!term
  const box=el('input')
  box.type='checkbox';box.checked=ctx.selected.includes(r)
  box.disabled=!r.available||ctx.busy||ctx.mode!=='regions'
  box.setAttribute('aria-label','Load '+r.label)
  box.onchange=()=>{
   inspect(r)
   load(box.checked?[...ctx.selected,r]:ctx.selected.filter(item=>item!==r))
   box.checked=!box.checked
  }
  const name=button(r.label+' · '+r.name,()=>inspect(r),r.name+(r.available?'':' · No 3D mesh'))
  row.append(arrow,box,name);tree.append(row)
  if(open&&kids&&!term)kids.forEach(item=>add(item,depth+1))
 }
 if(term){
  const matches=ctx.entries.filter(r=>[r.label,r.name,r.atlasId,...r.aliases].join(' ').toLowerCase().includes(term))
  matches.sort((a,b)=>Number(b.label.toLowerCase()===term)-Number(a.label.toLowerCase()===term))
  tree.append(el('small',matches.length+' matches'))
  matches.forEach(r=>add(r,0))
 }else for(const r of children.get(undefined)||[])add(r,0)
}
function download(url,file){
 const link=el('a');link.href=url;link.download='atlas-'+ctx.species+'-'+file;link.click()
}
function csv(){
 const p=ctx.connection
 if(ctx.mode==='connectivity'&&(!p||ctx.busy||document.querySelector('.connection-error')))return tell('Load a projection first.')
 const rows=p?[['experiment','source','metric','band','data_source','retrieved_utc','target_id','target','name','left','right','bilateral'],
 ...p.targets.map(t=>[p.experiment.id,p.source.label,p.metric,p.band,p.dataSource,p.retrieved,t.region.atlasId,t.region.label,t.region.name,t.validLeft?t.left:'',t.validRight?t.right:'',t.total])]:
 [['species','atlas_id','acronym','name','mesh_ids','color','opacity_percent','glow_percent','visible'],...ctx.selected.map(r=>{
 const o=getStyle(r);return [ctx.species,r.atlasId,r.label,r.name,r.ids.join('|'),o.color||'gradient',o.opacity,o.glow,o.visible]
 })]
 const content=rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n')
 const url=URL.createObjectURL(new Blob(['\ufeff',content],{type:'text/csv;charset=utf-8'}))
 download(url,(p?p.experiment.id:'regions')+'.csv')
 setTimeout(()=>URL.revokeObjectURL(url),6000)
}
function share(){
 const p=ctx.connection
 const data={fluorescence:fluorescence.value,species:ctx.species,mode:ctx.mode,state:ctx.state,view:ctx.view,camera:ctx.api.snapshot(),
 regions:ctx.selected.map(r=>[r.key,getStyle(r)]),
 projection:p&&{id:p.experiment.id,metric:p.metric,band:p.band,limit:p.limit,query:p.query,line:p.line}}
 const url=location.href.split('#')[0]+'#v2='+encodeURIComponent(JSON.stringify(data))
 if(!navigator.clipboard)return prompt('Copy this view link',url)
 return navigator.clipboard.writeText(url).then(()=>tell('View link copied'),()=>prompt('Copy this view link',url))
}
async function restore(){
 const data=JSON.parse(decodeURIComponent(location.hash.slice(4)))
 const {camera,state}=data
 if(!['mouse','human'].includes(data.species)||!['regions','connectivity'].includes(data.mode)||
 ![camera.position,camera.target].every(a=>Array.isArray(a)&&a.length===3&&a.every(x=>Number.isFinite(x)&&Math.abs(x)<10000))||
 ![camera.az,camera.el].every(Number.isFinite)||typeof data.view!=='string'||
 ![state.transparency,state.darkness,state.glow].every(n=>Number.isFinite(n)&&n>=0&&n<=100)||
 typeof state.brain!=='boolean'||typeof state.rotate!=='boolean')throw Error()
 async function wait(check){
  for(let i=0;i<150;i++){if(!ctx.busy&&check())return;await new Promise(r=>setTimeout(r,100))}
  throw Error()
 }
 await ctx.speciesTo(data.species);await wait(()=>ctx.species===data.species)
 if(data.mode==='connectivity'){
  await ctx.modeTo('connectivity');await wait(()=>ctx.mode==='connectivity')
  if(data.projection){
   if(typeof data.projection.query!=='string'||typeof data.projection.line!=='string')throw Error()
   try{await ctx.project(data.projection)}catch{tell('Projection unavailable. Check the Allen service and try again.');return}
  }
 }else{
  const items=data.regions.map(([key,opt])=>{
   const r=ctx.entries.find(x=>x.key===key&&x.available)
   if(!r||typeof opt.visible!=='boolean'||!(opt.opacity>=0&&opt.opacity<=100&&opt.glow>=0&&opt.glow<=200)||
    !Number.isFinite(opt.opacity)||!Number.isFinite(opt.glow)||opt.color&&!/^#[0-9a-f]{6}$/i.test(opt.color))throw Error()
   styleMap()[key]=opt;return r
  })
  await load(items)
 }
 setFluorescence(data.fluorescence===true);ctx.settings(state);ctx.setView(data.view);ctx.api.restore(camera)
}

let fluorescenceButton
const fluorescence=window.atlasFluorescence.enabled
function setFluorescence(on){
 fluorescence.value=on
 fluorescenceButton.setAttribute('aria-pressed',String(on))
 ctx.api?.fluorescence()
}
function mount(){
 const app=document.querySelector('.app'),ws=app.querySelector('.workspace')
 const panel=el('section',null,'wb-panel')
 tree=el('div',null,'wb-tree');info=el('div',null,'wb-info')
 layers=el('div',null,'wb-layers')
 search=el('input');search.placeholder='Find name, acronym or ID'
 search.type='search';search.oninput=directory
 panel.append(el('h2','Region directory'),search,tree,info,layers)
 ws.prepend(panel)
 status=el('div',null,'wb-status');status.role='status';app.append(status)
 actions=el('div',null,'wb-actions')
 dialog=el('dialog',null,'wb-dialog')
 dialog.innerHTML=`<h2>Brain Atlas · V2.0</h2>
 <p>Hongjiang Yang · Interactive anatomy & projection viewer</p>
 <h3>Using the directory</h3>
 <p>Expand branches with +. Click names for details, tick boxes to load surfaces, or click a visible region in 3D. Disabled boxes indicate unavailable meshes or read-only projection mode. Overlapping selections share meshes. The first selected layer controls shared surfaces. Glow multiplies the scene setting.</p>
 <h3>Fluorescence Mode</h3><p>Simulated surface lighting and texture, unrelated to measured fluorescence or cell locations. Adjust Shared glow intensity. PNG and shared views retain the effect. CSV data are unchanged.</p>
 <h3>Data and processing</h3>
 <p>Mouse · Allen CCF 2017. <a href="https://portal.brain-map.org/">Allen Institute</a>. Compressed OBJ surfaces, transformed for display. Composite labels may represent multiple structures.</p>
 <p>Human · DHBAv2 gyral 2025. Smoothed display surfaces. <a href="human-atlas/provenance.json">Annotation, terminology and processing</a>.</p>
 <p>Connectivity · <a href="connectivity/catalog.json">Allen experiment catalog</a> retrieved 2026-09-14. All 2,331 experiments have local ProjectionStructureUnionize summary data. Local atlas never calls Allen. Refresh requests the selected experiment from Allen and caches it in this browser when available. The published dataset stays unchanged. <a href="connectivity/snapshots/README.txt">Snapshot provenance</a>. CSV reports the data source and retrieval time. CSV contains the displayed top targets, ranked by bilateral value. Blank hemisphere cells indicate missing data. Projection volume is in mm³. Density and normalized volume are ratios. Axonal labeling does not measure synaptic strength.</p>
 <h3>Citation</h3><p>Yang, H. Brain Atlas v2.0. https://hongjiangyang.github.io/brain-atlas/ (include access date). Cite the original Allen dataset, atlas version and experiment IDs separately. See <a href="https://alleninstitute.org/terms-of-use/">provider terms</a> before redistribution.</p>
 <p>V2.0 · Structure browser, layer styling, region picking, PNG and CSV export, shareable views. <a href="../">Author homepage</a></p>`
 dialog.append(button('Close',()=>dialog.close()));app.append(dialog)
 fluorescenceButton=button('Fluorescence Mode',()=>setFluorescence(!fluorescence.value),'Simulated lighting only. No measured fluorescence.')
 fluorescenceButton.className='wb-fl'
 fluorescenceButton.setAttribute('aria-pressed','false')
 actions.append(button('Directory',()=>app.classList.toggle('wb-hide')),
 button('Controls',()=>app.classList.toggle('wb-quiet')),
 button('Theme',()=>app.classList.toggle('wb-light')),
 fluorescenceButton,button('PNG 2K',async()=>{const blob=await ctx.api.image(2048);if(!blob)throw Error('Rendering unavailable');const url=URL.createObjectURL(blob);download(url,'scene.png');setTimeout(()=>URL.revokeObjectURL(url),6000)},'Render 2048 px wide without interface'),
 button('CSV',csv,'Export selected regions or displayed targets'),button('Share',share,'Copy view link'),button('About',()=>dialog.showModal()))
 app.querySelector('header').after(actions)
 app.classList.add('wb')
 app.querySelector('.brand h1').setAttribute('data-release','2.0')
}
window.atlasV2=next=>{
 const first=!ctx,changed=first||ctx.entries!==next.entries
 const refresh=changed||ctx.selected!==next.selected||ctx.mode!==next.mode||ctx.connection!==next.connection
 const busyChanged=first||next.busy!==ctx.busy
 ctx=next
 if(first)mount()
 if(changed){
  byId=new Map(ctx.entries.filter(r=>r.atlasId!=null).map(r=>[r.atlasId,r]))
  children=new Map();opened.clear();search.value=''
  for(const r of ctx.entries){
   const parent=r.ancestors.at(ctx.species==='mouse'?-1:0)
   const key=byId.has(parent)?parent:undefined
   if(!children.has(key))children.set(key,[])
   children.get(key).push(r)
   if(key===undefined&&r.atlasId)opened.add(r.key)
  }
 }
 if(refresh){
  inspect(null)
  if(ctx.mode==='regions'){
   ctx.api.pick((id,side)=>{
     const r=byId.get(id)||ctx.selected.find(r=>r.ids.includes(id))
     inspect(r,side)
     if(r){
      document.querySelector('.app').classList.remove('wb-hide')
      info.scrollIntoView({block:'nearest'})
     }
   })
   ctx.api.hover(id=>{
    const r=byId.get(id)
    document.querySelector('.canvas-host canvas').title=r?r.label+' · '+r.name:''
   })
   ctx.selected.forEach(getStyle)
   paint()
  }
  renderLayers()
 }
 if(refresh||busyChanged)directory()
 layers.inert=ctx.busy
 actions.querySelectorAll('button').forEach(b=>b.disabled=ctx.busy||(b.textContent==="CSV"&&ctx.mode==="connectivity"&&(!ctx.connection||!!document.querySelector(".connection-error"))))
 if(first&&location.hash.startsWith('#v2='))restore().catch(()=>tell('View could not be restored. Check the link and data service.'))
}
})()
