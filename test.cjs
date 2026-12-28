const {readFileSync,existsSync}=require('node:fs')
const assert=require('node:assert/strict')
const src=readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(src)
const {plans,cost}=new Function(src.split('const rows=')[0]+';return {plans,cost}')()
assert.deepEqual(plans.map(p=>p.slice(1).map(x=>x[1])),[[800,2000,10000,20000,50000],[499,1999,9999,19999],[2000,20000,10000,20000]])
assert.deepEqual(plans.flatMap(p=>p.slice(1).filter(x=>x[2])),[['Pro',20000,12]])
for(const [n,a,b] of [[8,160,200],[10,200,200],[11,220,200],[12,240,200],[13,260,400],[24,480,400]]){
 assert.equal(cost(plans[2][1],n),100*a)
 assert.equal(cost(plans[2][2],n),100*b)
}
assert.equal(cost(plans[0][2],12),24000)
assert.equal(cost(plans[1][1],12),5988)
for(const file of ['README.md','billing.md','plans.md'])for(const [,path] of readFileSync(file,'utf8').matchAll(/\]\(([^)]+)\)/g))if(!path.startsWith('https://'))assert.ok(existsSync(path),path)
console.log('Prices, periods, boundary months and links passed')
