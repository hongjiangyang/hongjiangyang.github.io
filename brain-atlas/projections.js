(() => {
  const endpoint = 'https://api.brain-map.org/api/v2/data/ProjectionStructureUnionize/query.json'
  const fields = ['structure_id','hemisphere_id','sum_pixels','normalized_projection_volume','projection_density','projection_volume']
  const prefix = 'allen-unionize-v1'
  let directory
  const catalog = () => directory ??= fetch('connectivity/catalog.json').then(r => r.json()).catch(error => {
    directory = null
    throw error
  })
  function decode(record,id,structures,source){
    if(record.id!==id || !record.rows.length || !Number.isFinite(Date.parse(record.date))) throw Error('Invalid experiment')
    const seen = new Set()
    const rows = record.rows.map(values=>{
      const [structure,side] = values
      const key = structure+':'+side
      if(!structures.has(structure)||![1,2,3].includes(side)||seen.has(key)||
         values.length!==fields.length||!values.every(Number.isFinite)) throw Error('Invalid projection record')
      seen.add(key)
      return Object.fromEntries(fields.map((field,i)=>[field,values[i]]))
    })
    return Object.assign(rows,{source,date:record.date})
  }
  async function live(id,structures,signal,compact){
    let criteria = '[section_data_set_id$eq'+id+'],[is_injection$eqfalse]'
    const params = new URLSearchParams({criteria,num_rows:'all'})
    if(compact) params.set('only',['section_data_set_id','is_injection',...fields].join(','))
    const response=await fetch(endpoint+'?'+params,{signal,cache:'no-store'})
    if(!response.ok) throw Error('Allen HTTP '+response.status)
    const result=await response.json()
    if(!result.success||!Array.isArray(result.msg)||result.msg.length!==result.total_rows||
      result.msg.some(row=>row.section_data_set_id!==id||row.is_injection!==false)) throw Error('Invalid or incomplete Allen response')
    const record={id,date:new Date().toISOString(),rows:result.msg.filter(row=>structures.has(row.structure_id)).map(row=>fields.map(f=>row[f]))}
    const data=decode(record,id,structures,'Allen live')
    if(window.caches) caches.open(prefix).then(cache=>cache.put(new URL('connectivity/cache/'+id,location.href),new Response(JSON.stringify(record)))).catch(()=>{})
    return data
  }
  async function backup(id,structures,signal,useCache=true){
    if(useCache)try{
      const cache=await caches.open(prefix)
      const hit=await cache.match(new URL('connectivity/cache/'+id,location.href))
      if(hit)return decode(await hit.json(),id,structures,'Browser cache')
    }catch{}
    const resp=await fetch('connectivity/snapshots/'+id+'.json.gz',{signal})
    if(!resp.ok)throw Error('Snapshot unavailable')
    const bytes=new Uint8Array(await resp.arrayBuffer())
    const file=new Blob([bytes])
    const body=bytes[0]===31?file.stream().pipeThrough(new DecompressionStream('gzip')):file
    return decode(await new Response(body).json(),id,structures,'Atlas snapshot')
  }
  window.getProjectionRows=async(id,signal)=>{
    const mode=document.querySelector('#projection-source')?.value||'local'
    const structures=new Set((await catalog()).structures)
    const timed=ms=>AbortSignal.any([signal,AbortSignal.timeout(ms)])
    // Stable default for ordinary queries and links opened in a fresh tab.
    if(mode==='local'){
      try{return await backup(id,structures,timed(20000),false)}
      catch(error){
        signal.throwIfAborted()
        throw Error('Experiment '+id+' 路 Atlas file unavailable. Retry or select Allen live only.')
      }
    }
    let error
    if(mode==='live'||mode==='auto'){
      for(const compact of [true,false]){
        try{return await live(id,structures,timed(mode==='live'?24000:9000),compact)}
        catch(e){signal.throwIfAborted();error=e}
      }
    }
    if(mode!=='live'){
      try{return await backup(id,structures,timed(9000))}
      catch(e){signal.throwIfAborted();error??=e}
    }
    throw Error('Experiment '+id+' 路 '+error.message+'. '+(mode==='live'?'Try Auto for saved data.':'No usable saved data. Retry Allen live.'))
  }
})()
