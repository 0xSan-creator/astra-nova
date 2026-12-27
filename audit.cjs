// Run with Node.js from this directory. No packages or network needed.
const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(__dirname + '/index.html','utf8')
const code = html.split('<script>')[1].split('</script>')[0]
const engine = code.slice(0,code.indexOf('const canvas='))
const storyboard = code.slice(code.indexOf('const finish='),code.indexOf('function stats('))
const {sim,wire,pre} = require('node:vm').runInNewContext(engine + '\n' + storyboard + '\n;({sim,wire,pre})')
const {history,calls,orders,feeds} = sim
const cents = n => Math.round(n*100)
assert.equal(calls.length,144)
assert.equal(wire.length,24)
assert.equal(history[0].balance,50)
let pnl = [0,0], wins = 0, losses = 0
for (const call of calls) {
  const row = history[call.n+1], order = row.close
  assert.equal(Boolean(order),call.ok)
  if(order) {
    assert.equal(order.j,call.j)
    pnl[order.j] += cents(order.net)
    wins += Number(order.net>0)
    losses += Number(order.net<0)
  }
  assert.equal(cents(row.balance),5000+pnl[0]+pnl[1])
  for(let j=0;j<2;j++)assert.equal(cents(row.profits[j]),pnl[j])
}
const btc = history[12].rank[0]
assert.equal(btc.j,0)
assert.equal(btc.votes,12)
assert.equal(calls[12].reason,'News veto')
assert.equal(cents(btc.price),6883820)
assert.equal(cents(feeds[0][pre+65].c),6902735)
assert.equal(cents(history.at(-1).balance),2874635)
assert.equal(orders.length,109)
assert.equal(wins,68)
assert.equal(losses,41)
console.log(wire.find(w=>w.minute===60).title)
console.log('08:00 BTC',btc.price.toFixed(2),btc.votes,'votes',calls[12].reason)
console.log('08:05 BTC',feeds[0][pre+65].c.toFixed(2))
console.log({decisions:calls.length,blocked:calls.filter(c=>!c.ok).length,wins,losses,scriptedClose:history.at(-1).balance})
