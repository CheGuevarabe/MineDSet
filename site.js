const $=s=>document.querySelector(s)
const slides=[...document.querySelectorAll('.photos img')]
let current=0
const light=document.getElementById('switch')
function change(step){
  current=(current+step+slides.length)%slides.length
  slides.forEach((img,i)=>{
    img.classList.toggle('active',i===current)
    img.setAttribute('aria-hidden',i!==current)
  })
  $('output').value='0'+(current+1)
  $('.track').style.setProperty('--progress',100*(current+1)/slides.length+'%')
  light.style.transform=current?"translate(-50%,-50%) rotate(16deg)":""
  draw()
  if(!quietEntry)ignite()
}
document.querySelectorAll('.controls button').forEach((el,i)=>el.onclick=()=>change(i?1:-1))
let start
$('#accueil').ontouchstart=e=>start=e.touches[0]
$('#accueil').ontouchend=e=>{
  const dx=e.changedTouches[0].clientX-start.clientX
  if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY)) change(dx<0?1:-1)
}
function menu(open){
  $('#menu').classList.toggle('open',open)
  $('#burger').setAttribute('aria-expanded',open)
}
$('#burger').onclick=()=>menu(!$('#menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger')) menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const modal=document.getElementById("zoom")
document.querySelectorAll('.panel').forEach(el=>el.onclick=()=>{
  $('#zoom img').src=el.querySelector('img').currentSrc || el.querySelector('img').src
  $('#zoom img').alt=el.querySelector('img').alt
  modal.querySelector(".next").hidden=!el.closest(".tour");modal.showModal()
})
modal.onclick=()=>modal.close()
const ribbon=document.createElement('div')
ribbon.className='ribbon'
ribbon.setAttribute('aria-hidden','true')
ribbon.innerHTML=('<div>'+['Mine.D.Set','Force','Cardio','Mobilité','マイン・ディー・セット'].map(s=>s+'<em>✦</em>').join('')+'</div>').repeat(4)
$('#accueil').after(ribbon)

// Traits de plume orientés vers l’enseigne.
function draw(canvas=$('#ink')){
 const entrance=canvas.id==='entry-ink'
 const ctx=canvas.getContext('2d')
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2)
 canvas.width=w*d; canvas.height=h*d;ctx.scale(d,d)
 let seed=127
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 const portrait=w<=innerHeight
 const x=w*(entrance?.5:portrait?.51:.75),y=h*(entrance?.47:portrait?.29:.49)
 const unit=slides[0].clientWidth/1440
 if(!entrance)Object.assign(light.style,{left:x+"px",top:y+"px",width:450*unit+"px",height:310*unit+"px"})
 ctx.save();ctx.translate(x,y)
 for(let i=0;i<560;i++){
   ctx.save()
   const angle=rnd()*Math.PI*2
   ctx.rotate(angle)
   const edge=Math.min((Math.cos(angle)>0?w-x:-x)/Math.cos(angle),(Math.sin(angle)>0?h-y:-y)/Math.sin(angle))
   ctx.fillStyle='rgba(243,239,222,'+(rnd()*.32)+')'
   const from=edge-(.03+rnd()**4*.28)*Math.min(w,h)
   ctx.beginPath();ctx.moveTo(from,0);ctx.lineTo(edge+10,0);ctx.lineTo(edge+10, .45+rnd()**5*3);ctx.fill()
   ctx.restore()
 }
 if(!entrance && !current){
   ctx.scale(unit,unit);ctx.rotate(-.64)
   ctx.fillStyle='#ff382c'
   for(let i=0;i<76;i++){
     let a=rnd()*.8-1.6, len=3.9+rnd()*2.9,rx=286+rnd()*16,ry=195+rnd()*12
     ctx.beginPath()
     for(let j=0;j<=110;j++){
       const t=a+len*j/110
       const off=(j/110)*14
       ctx.lineTo((rx+off)*Math.cos(t),(ry-off)*Math.sin(t))
     }
     for(let j=110;j>=0;j--){
       const t=a+len*j/110, off=(j/110)*14, thick=Math.sin(j/110*Math.PI)*(rnd()*2+.4)
       ctx.lineTo((rx+off+thick)*Math.cos(t),(ry-off+thick)*Math.sin(t))
     }
     ctx.fill()
   }
   for(let i=0;i<180;i++){
     const a=rnd()*6.28,dist=1+rnd()**3*.25
     ctx.beginPath();ctx.arc(300*dist*Math.cos(a),200*dist*Math.sin(a),.3+rnd()**5*3,0,Math.PI*2);ctx.fill()
   }
 }
 ctx.restore()
}
window.addEventListener('resize',()=>{
  draw()
  if(entry.open)draw($('#entry-ink'))
})
draw()
// Grain de papier imprimé.
const paper=document.createElement('canvas')
paper.width=paper.height=250
const ctx=paper.getContext('2d'),noise=ctx.createImageData(250,250)
for(let i=0;i<noise.data.length;i+=4){
 const v=Math.random()
 noise.data[i]=noise.data[i+1]=noise.data[i+2]=v>.6?255:0
 noise.data[i+3]=v<.035?70:Math.random()*13
}
ctx.putImageData(noise,0,0)
const texture=document.createElement('div')
texture.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:10;background-image:url('+paper.toDataURL()+')'
document.body.append(texture)



const hero=$('#accueil'), buzz=$('#buzz'), entry=$('#entry')
buzz.volume=.16
let lastIgnition=-Infinity, soundBlocked=false, quietEntry=false, entering=false
function heroVisible(){
  const {top,bottom}=hero.getBoundingClientRect()
  return !document.hidden && top<=innerHeight*.5 && bottom>innerHeight*.5
}
function flashNeon(){
  hero.classList.add('lit')
  light.setAttribute('aria-label','Rejouer l’allumage du néon avec le son')
  const image=slides[current]
  image.classList.remove('strike')
  void image.offsetWidth
  image.classList.add('strike')
  if(entry.open){
    entry.classList.add('ignited')
    setTimeout(finishEntry,matchMedia('(prefers-reduced-motion: reduce)').matches?0:970)
  }
}
function ignite(){
  // Un survol suivi d’un clic ne doit pas superposer deux grésillements.
  if(!soundBlocked && performance.now()-lastIgnition<950)return
  const started=lastIgnition=performance.now()
  soundBlocked=false
  light.classList.remove('needs-sound')
  // Caler le premier éclair sur le début réel du son, même si le réseau tarde.
  let lit=false
  const show=()=>{
    if(lit || lastIgnition!==started)return
    lit=true
    flashNeon()
  }
  const fallback=setTimeout(show,250)
  buzz.currentTime=0
  buzz.play().then(show).catch(error=>{
    if(lastIgnition!==started)return
    show()
    soundBlocked=error.name==='NotAllowedError'
    light.classList.toggle('needs-sound',soundBlocked)
  }).finally(()=>clearTimeout(fallback))
}
function finishEntry(){
  if(!entry.open)return
  entry.close()
  draw()
  hero.tabIndex=-1
  hero.focus({preventScroll:true})
}
function enterSite(silent){
  if(entering)return
  entering=true
  quietEntry=silent
  // Lecture dans le geste d’entrée lui-même, sans attendre l’animation.
  if(silent)flashNeon()
  else ignite()
}
$('#enter').onclick=()=>enterSite(false)
entry.oncancel=e=>{e.preventDefault();enterSite(true)}
if((!location.hash || location.hash==='#accueil') && entry.showModal){
  entry.showModal()
  draw($('#entry-ink'))
  draw()
}else{
  hero.classList.add('lit')
}
light.onclick=()=>{quietEntry=false;ignite()}
// Ne pas détourner les liens, les commandes du diaporama ou le défilement.
function resumeNeon(e){
  if(!e.isTrusted || !soundBlocked || !heroVisible() || e.target.closest('a,button'))return
  if(e.type==='keydown' && !['Enter',' '].includes(e.key))return
  if(e.type==='pointerdown' && (e.pointerType!=='mouse' || e.button!==0))return
  ignite()
}
hero.addEventListener('pointerdown',resumeNeon,{passive:true})
hero.addEventListener('click',resumeNeon)
document.addEventListener('keydown',resumeNeon)
const tabs=Array.from(document.querySelectorAll('[role=tab]'))
tabs.forEach((tab,i)=>{
 tab.onclick=()=>tabs.forEach(t=>{
   const active=t===tab
   t.setAttribute('aria-selected',active)
   t.tabIndex=active?0:-1
   document.getElementById(t.getAttribute('aria-controls')).hidden=!active
 })
 tab.onkeydown=e=>{
   if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
     e.preventDefault()
     const target=tabs[e.key==='Home'?0:e.key==='End'?1:1-i]
     target.focus();target.click()
   }
 }
})
$('.portrait').onclick=function(){
 const manga=this.getAttribute('aria-pressed')!=='true'
 this.setAttribute('aria-pressed',manga)


}
const views=[
 ['assets/studio.webp','assets/studio-800.webp','Vue d’ensemble de la salle'],
 ['assets/mirror.webp','assets/mirror-800.webp','Le miroir et le plateau d’entraînement'],
 ['assets/bike.webp','assets/bike-800.webp','Le vélo elliptique et la cage'],
 ['assets/window.webp','assets/window-800.webp','Le coin près de la fenêtre']
]
let view=0
function visit(step){
 view=(view+views.length+step)%views.length
 const [src,small,alt]=views[view]
 const img=$('.tour img')
 $('.tour source').srcset=small||src
 img.src=src
 img.alt=alt
 if(modal.open){
   $('#zoom img').src=matchMedia('(max-width: 800px)').matches && small ? small : src
   $('#zoom img').alt=alt
 }
 $('.tour output').value='0'+(view+1)+' / 0'+views.length
}
$('.tour .next').onclick=()=>visit(1)
$('#zoom .next').onclick=e=>{e.stopPropagation();visit(1)}
const player=$('#player'),film=$('#player video'),playlist=[...document.querySelectorAll('.playlist button')]
let index=0
function choose(n){
 index=(n+playlist.length)%playlist.length
 const item=playlist[index]
 playlist.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 $('.solo video').src=item.dataset.file+'#t='+item.dataset.time
 $('.solo .movie').setAttribute('aria-label','Lire la vidéo • '+item.textContent)
 $('#player output').value=item.textContent
 if(player.open)play(true)
}
function play(solo){
 $('#player .pager').hidden=!solo
 film.src=solo?playlist[index].dataset.file:$('.group video').src.split('#')[0]
 film.setAttribute('aria-label',solo?playlist[index].textContent:'Cours collectif')
 if(!player.open)player.showModal()
 film.play().catch(()=>{})
}
playlist.forEach((btn,i)=>btn.onclick=()=>choose(i))
document.querySelectorAll('.pager button').forEach(btn=>btn.onclick=()=>choose(index+(btn.classList.contains('prev')?-1:1)))
$('.solo .movie').onclick=()=>play(true)
$('.group .movie').onclick=()=>play(false)
$('#player .close').onclick=()=>player.close()
player.onclose=()=>{film.pause();film.removeAttribute('src');film.load()}
choose(0)
function swipe(el,move){
 let x,y
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
 el.addEventListener('touchend',e=>{
   const dx=e.changedTouches[0].clientX-x
   if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y))move(dx<0?1:-1)
 },{passive:true})
}
swipe($('.tour'),visit)
swipe($('.solo .movie'),step=>choose(index+step))
modal.onkeydown=e=>{
 if(!$('#zoom .next').hidden && ['ArrowLeft','ArrowRight'].includes(e.key))visit(e.key==='ArrowRight'?1:-1)
}




const legal=$('#legal')
$('#legal-open').onclick=()=>legal.showModal()
$('#legal .close').onclick=()=>legal.close()
legal.onclick=e=>{
 const r=legal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) legal.close()
}
swipe(modal,step=>{if(!$('#zoom .next').hidden) visit(step)})
