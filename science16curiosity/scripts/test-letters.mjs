import assert from 'node:assert/strict'
import {types} from '../data.js'
import {letter} from '../letters.js'
for(const mode of ['life','harbor']){
 const answers=Array.from({length:36},(_,i)=>i%2?1:-2)
 const texts=new Set()
 for(const t of types){
  const parts=letter(t,t.bits.map(x=>x?1:-1),answers,mode)
  assert.ok(parts.length===2&&parts.every(Boolean))
  texts.add(parts[0])
 }
 assert.equal(texts.size,16)
 for(const x of [0,-3,3])assert.ok(letter(types[0],[0,0,0,0],answers.map(()=>x),mode).every(Boolean))
}
console.log('PASS letters')
