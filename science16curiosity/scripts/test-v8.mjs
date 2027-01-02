import assert from 'node:assert/strict'
import {makeBank,score,classify,questions,types} from '../data.js'
import {life,lifeStories} from '../life.js'
assert.equal(lifeStories.length,16)
assert.equal(life.length,6)
assert.ok(life.every(s=>s.questions.length===6))
for(const bank of [questions,makeBank(life)]){
 assert.equal(bank.length,36)
 assert.ok(bank.every((q,i)=>q.id===i&&q.scenario===Math.floor(i/6)&&q.text&&q.left&&q.right&&q.left!==q.right))
 for(let a=0;a<4;a++){
  const group=bank.filter(q=>q.axis===a)
  assert.equal(group.length,9)
  assert.equal(Math.abs(group.reduce((n,q)=>n+q.sign,0)),1)
 }
 for(const t of types){
  const values=bank.map(q=>q.sign*(t.bits[q.axis]?3:-3))
  const s=score(values,bank)
  assert.deepEqual(s,t.bits.map(b=>b?1:-1))
  assert.equal(classify(s),t)
  assert.equal(classify(score(bank.map(()=>0),bank),t.bits),t)
 }
}
assert.equal(new Set([...questions,...makeBank(life)].map(q=>q.text)).size,72)
console.log('PASS 72 prompts, both modes, all 16 types and ties')
