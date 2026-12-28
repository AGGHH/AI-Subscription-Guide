
const plans=[
 ['ChatGPT / Codex',['Go',800],['Plus',2000],['Pro 100',10000],['Pro 200',20000],['Pro 500',50000]],
 ['Gemini · Google AI',['Plus',499],['Pro',1999],['Ultra 5×',9999],['Ultra 20×',19999]],
 ['Claude / Claude Code',['Pro',2000],['Pro',20000,12],['Max',10000],['Ultra',20000]]
]
function cost(plan,m){return plan?plan[1]*Math.ceil(m/(plan[2]||1)):0}
const usd=c=>'$'+(c/100).toFixed(2)

const el=id=>document.getElementById(id)
const picks=plans.map(([name,...options])=>{
 const l=document.createElement('label'), s=document.createElement('select')
 l.textContent=name
 s.add(new Option('不订阅'))
 for(const [title,price,year] of options)s.add(new Option(title+' · '+usd(price)+(year?'/年':'/月')))
 l.append(s);el('choices').append(l)
 return s
})
function render(){
 const m=el('months'),rate=el('rate'),n=Number(m.value)
 for(const id of ['avg','cny','parts','tip','total'])el(id).textContent=''
 el('period').textContent='预计支出 · USD'
 if(!m.validity.valid){el('tip').textContent='请输入 1 至 120 的整数月数。';return}
 let sum=0,selected=0
 picks.forEach((s,i)=>{
  if(!s.selectedIndex)return
  const plan=plans[i][s.selectedIndex],value=cost(plan,n)
  sum+=value;selected++
  const row=document.createElement('div')
  row.className='line'
  for(const text of [plans[i][0].split(' / ')[0]+' '+plan[0],usd(value)]){
   const item=document.createElement('span');item.textContent=text;row.append(item)
  }
  el('parts').append(row)
 })
 el('period').textContent=n+' 个月预计支出 · USD'
 el('total').textContent=usd(sum)
 el('avg').textContent='平均每月 '+usd(sum/n)
 el('cny').textContent=!rate.validity.valid?'请检查汇率，须大于 0 且不超过 1000。':rate.value?'约合人民币 ¥'+(sum*Number(rate.value)/100).toFixed(2):''
 const pro=picks[2].selectedIndex
 if(pro===1||pro===2){
  const a=cost(plans[2][1],n),b=cost(plans[2][2],n)
  el('tip').textContent='Claude Pro 月付累计 '+usd(a)+'，年付累计 '+usd(b)+'。'+(a===b?'两种方式持平。':(a<b?'月付':'年付')+'省 '+usd(Math.abs(a-b))+'。')
 }else el('tip').textContent=selected?'按所选月费连续支付 '+n+' 次。切换到 Claude Pro 可查看月付和年付的差额。':'选一个套餐开始计算。'
}
function resetDemo(){
 picks.forEach((s,i)=>s.selectedIndex=i===2?2:0)
 el('months').value=11;el('rate').value='';render()
}
document.addEventListener('input',render)
el('reset').onclick=resetDemo
resetDemo()
