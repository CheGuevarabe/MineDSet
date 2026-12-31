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
// Sur les anciens Safari, <dialog> ne fournit pas toujours showModal().
for(const dialog of document.querySelectorAll('dialog')){
  if(typeof dialog.showModal==='function')continue
  let previous
  dialog.showModal=()=>{
    previous=document.activeElement
    dialog.setAttribute('open','')
    dialog.open=true
    document.body.classList.add('dialog-open')
    dialog.querySelector('button').focus()
  }
  dialog.close=()=>{
    if(!dialog.open)return
    dialog.open=false
    dialog.removeAttribute('open')
    document.body.classList.remove('dialog-open')
    dialog.dispatchEvent(new Event('close'))
    if(previous)previous.focus()
  }
  document.addEventListener('keydown',e=>{
    if(dialog.open && e.key==='Escape' && dialog.dispatchEvent(new Event('cancel',{cancelable:true})))dialog.close()
  })
}
// Une seule navigation pour la salle, le matériel et les deux pages du carnet.
const wrap=(n,len)=>(n+len)%len
const count=(n,len)=>[n+1,len].map(x=>String(x).padStart(2,'0')).join(' / ')
const modal=$('#zoom')
const shots=[
  ['assets/salle-172.webp','assets/salle-172-800.webp','Vue d’ensemble de la salle depuis les tapis'],
  ['assets/salle-861.webp','assets/salle-861-800.webp','Rangements, tapis et accessoires sous le néon'],
  ['assets/salle-288.webp','assets/salle-288-800.webp','Le plateau d’entraînement face au miroir'],
  ['assets/salle-227.webp','assets/salle-227-800.webp','Les affiches et le tonneau près de la fenêtre'],
  ['assets/salle-809.webp','assets/salle-809-800.webp','Les haltères et les steps sous l’emblème de Mine.D.Set'],
  ['assets/salle-968.webp','assets/salle-968-800.webp','Le vélo elliptique devant la cage de musculation'],
  ['assets/salle-901.webp','assets/salle-901-800.webp','Les barres le long du mur noir'],
  ['assets/salle-326.webp','assets/salle-326-800.webp','Les steps au pied du néon'],
  ['assets/salle-448.webp','assets/salle-448-800.webp','Le crâne lumineux au-dessus de la salle']
]
const compact=matchMedia('(max-width: 800px)')
let zoomGallery
function pager(el,move){
  el.querySelectorAll('button.next').forEach(button=>{
    button.onclick=()=>move(button.classList.contains('prev')?-1:1)
  })
}
function keys(dialog,move){
  dialog.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      move(e.key==='ArrowRight'?1:-1)
    }
  }
}
function gallery(container,items){
  const buttons=[...container.querySelectorAll('.panel')]
  const tour=container.classList.contains('tour')
  let pos=0
  function move(step){
    pos=wrap(pos+step,items.length)
    const [large,small,alt]=items[pos]
    if(tour){
      const image=container.querySelector('img')
      container.querySelector('source').srcset=small
      image.src=large
      image.alt=alt
      container.querySelector('output').value=count(pos,items.length)
    }
    if(zoomGallery===move){
      const image=modal.querySelector('img')
      image.src=compact.matches?small:large
      image.alt=alt
      modal.querySelector('output').value=count(pos,items.length)
    }
  }
  if(tour){
    pager(container,move)
    swipe(container,move)
  }
  buttons.forEach((button,i)=>button.onclick=()=>{
    if(!tour)pos=i
    zoomGallery=move
    move(0)
    modal.showModal()
  })
}
gallery($('#salle .tour'),shots)
gallery($('#training .tour'),[shots[5],shots[4]])
gallery($('.sketches'),Array.from(document.querySelectorAll('.sketches picture'),picture=>{
  const img=picture.querySelector('img')
  return [img.src,picture.querySelector('source').srcset,img.alt]
}))
const zoomStep=step=>zoomGallery?.(step)
pager(modal,zoomStep)
keys(modal,zoomStep)
swipe(modal,zoomStep)
modal.querySelector('.close').onclick=()=>modal.close()
modal.onclose=()=>{zoomGallery=null}
window.addEventListener('resize',()=>{if(modal.open)zoomStep(0)})
function closeOutside(dialog){
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  })
}
closeOutside(modal)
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
// Chaque playlist conserve sa position, même une fois le lecteur fermé.
const player=$('#player'),film=$('#player video')
const soloButtons=[...document.querySelectorAll('.playlist button')]
const soloClips=soloButtons.map(b=>[b.dataset.file,b.dataset.poster,b.textContent])
const groupClips=[
 ['assets/collectif-6.mp4','assets/collectif-6.webp','Circuit à quatre avec haltères, sangles et caisson'],
 ['assets/collectif-4.mp4','assets/collectif-4.webp','Exercices sur l’échelle de rythme et travail au sol'],
 ['assets/collectif-7.mp4','assets/collectif-7.webp','Travail des appuis et montées sur caisson'],
 ['assets/collectif-5.mp4','assets/collectif-5.webp','Ateliers de coordination en groupe'],
 ['assets/collectif-3.mp4','assets/collectif-3.webp','Entraînement en groupe dans la salle']
]
let playerStep
function playlist(container,clips,solo){
  const preview=container.querySelector('.movie')
  let pos=0
  function select(index){
    pos=wrap(index,clips.length)
    const [,cover,title]=clips[pos]
    const counter=count(pos,clips.length)
    const label=solo?title:'Cours collectif · '+counter
    const image=preview.querySelector('img')
    image.src=cover
    image.alt=title
    if(solo)soloButtons.forEach((b,i)=>b.setAttribute('aria-pressed',i===pos))
    else preview.querySelector('output').value=counter
    preview.setAttribute('aria-label','Lire la vidéo · '+label)
    if(player.open && playerStep===move)play()
  }
  function move(step){select(pos+step)}
  function play(){
    const [src,cover,title]=clips[pos]
    playerStep=move
    const label=solo?title:'Cours collectif · '+count(pos,clips.length)
    player.querySelector('output').value=label
    film.setAttribute('aria-label',label)
    film.poster=cover
    film.src=src
    if(!player.open)player.showModal()
    film.play().catch(()=>{})
  }
  if(solo)soloButtons.forEach((button,i)=>button.onclick=()=>select(i))
  pager(container,move)
  swipe(preview,move)
  preview.onclick=play
  select(0)
}
playlist($('.solo'),soloClips,true)
playlist($('.group'),groupClips,false)
pager(player,step=>playerStep(step))
keys(player,step=>playerStep(step))
swipe(player,step=>playerStep(step))
$('#player .close').onclick=()=>player.close()
player.onclose=()=>{film.pause();film.removeAttribute('src');film.load()}
function swipe(el,move){
  let start=null
  el.addEventListener('touchstart',e=>{
    start=e.touches.length===1?e.touches[0]:null
  },{passive:true})
  el.addEventListener('touchcancel',()=>{start=null})
  el.addEventListener('touchend',e=>{
    if(!start||e.touches.length)return
    const dx=e.changedTouches[0].clientX-start.clientX
    const dy=e.changedTouches[0].clientY-start.clientY
    start=null
    if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.25){
      if(e.cancelable && !el.matches('dialog'))e.preventDefault()
      move(dx<0?1:-1)
    }
  },{passive:false})
}

const legal=$('#legal')
$('#legal-open').onclick=()=>legal.showModal()
$('#legal .close').onclick=()=>legal.close()
closeOutside(legal)

// Une invitation à chaque passage près du titre du chapitre 3.
const resolution=$('#resolution')
const training=$('#training')
let offerArmed=true, offerTimer
function nearTraining(top){
  return top<=innerHeight*.56 && top>=-innerHeight*.2
}
function showOffer(){
  offerTimer=null
  if(!offerArmed||!nearTraining(training.getBoundingClientRect().top)||document.hidden||document.querySelector('dialog[open]'))return
  offerArmed=false
  resolution.showModal()
}
function watchTraining(){
  if(resolution.open)return
  const top=training.getBoundingClientRect().top
  // Une marge évite les réouvertures lors de petits mouvements après fermeture.
  if(top>innerHeight*.8 || top < -innerHeight*.45)offerArmed=true
  if(!nearTraining(top)){
    clearTimeout(offerTimer)
    offerTimer=null
  }else if(offerArmed && !offerTimer && scrollY>0){
    offerTimer=setTimeout(showOffer,180)
  }
}
window.addEventListener('scroll',watchTraining,{passive:true})
resolution.querySelectorAll('button,a').forEach(el=>el.addEventListener('click',()=>resolution.close()))
closeOutside(resolution)
