const {readFileSync,existsSync}=require('node:fs')
const assert=require('node:assert/strict')
const src=readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(src)
const cost=new Function(src.split('const rows=')[0]+';return cost')()
for(const [price,period,m,result] of [[99,1,8,79200],[960,12,8,96000],[960,12,12,96000],[960,12,13,192000],[0.29,1,3,87],[0,1,8,0]])assert.equal(cost(price,period,m),result)
for(const file of ['README.md','billing.md','plans.md'])for(const [,path] of readFileSync(file,'utf8').matchAll(/\]\(([^)]+)\)/g))if(!path.startsWith('https://'))assert.ok(existsSync(path),path)
console.log('6 cost checks and internal links passed')
