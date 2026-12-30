(function(){
function mount(block){
 if(block.dataset.active)return
 let tpl=block.querySelector('template')
 if(!tpl)return
 let live=tpl.content.cloneNode(true).querySelector('.ah-active')
 let btn=[...live.querySelectorAll('button')],slides=[...live.querySelectorAll('.ah-view')],status=live.querySelector('.ah-live-status')
 const full=block.querySelector('.ah-still')
 let pending=null
 function fail(){
   if(pending)pending.disconnect()
   block.classList.remove('ah-enriched')
   block.querySelector('details')?.remove()
   live.remove()
   delete block.dataset.active
 }
 function activate(i,announce){
   for(let k=0;k<btn.length;k++){
    let on=k===i
    btn[k].setAttribute('aria-pressed',String(on))
    slides[k].setAttribute('aria-hidden',String(!on))
    if(on)slides[k].querySelector('img').loading='eager'
   }
   if(announce)status.textContent=slides[i].querySelector('figcaption').textContent
 }
 for(let [i,b] of btn.entries()){
   b.addEventListener('click',()=>activate(i,true))
   b.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
    e.preventDefault()
    let next=e.key==='Home'?0:e.key==='End'?btn.length-1:(i+btn.length+(e.key==='ArrowLeft'?-1:1))%btn.length
    btn[next].focus();activate(next,true)
   })
 }
 function ready(){
  if(!block.isConnected||block.dataset.active)return
  block.dataset.active='true'
  if(full){
    let d=document.createElement('details'),summary=document.createElement('summary')
    summary.textContent=block.dataset.full
    d.append(summary,full.cloneNode(true));d.lastElementChild.className='ah-original'
    d.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'))
    block.append(d)
  }
  live.querySelectorAll('img').forEach(img=>img.addEventListener('error',fail,{once:true}))
  block.prepend(live)
  block.classList.add('ah-enriched')
  activate(Number(block.dataset.first)||0,false)
 }
 if('IntersectionObserver' in window&&!block.closest('[data-review]')){
  pending=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){pending.disconnect();ready()}},{rootMargin:'800px 0px'})
  pending.observe(block)
 }else ready()
}
function start(root=document){root.querySelectorAll('.ah-mount').forEach(mount)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>start());else start()
document.addEventListener('ah-preview',e=>start(e.target))
})();
