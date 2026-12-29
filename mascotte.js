// Mine.D.Set — dessin vectoriel de l'emblème et ses mimiques
(() => {
  const ink = '#09090c'
  const mirror = part => part + '<g transform="scale(-1 1)">' + part + '</g>'
  const weights = mirror(`
    <g transform="translate(48 -18) rotate(-28)">
      <rect x="-19" y="-4.8" width="47" height="9.6" rx="3"/>
      <rect x="1" y="-20" width="11" height="40" rx="3.5"/>
      <rect x="12" y="-15" width="10" height="30" rx="3.5"/>
    </g>
    <g transform="translate(45 32) rotate(37)">
      <rect x="-20" y="-4.8" width="47" height="9.6" rx="3"/>
      <rect x="0" y="-19" width="11" height="38" rx="3.5"/>
      <rect x="11" y="-14" width="10" height="28" rx="3.5"/>
    </g>`)
  const socket = '<path d="M-29 -2L-5 3C-8 17 -31 15 -29 -2Z"/>'
  const cheek = '<path d="M-24 17Q-17 17 -15 24Q-15 17 -24 17"/>'
  const nose = '<circle cy="17" r="3.7"/>'
  const smile = '<path d="M-15 26Q0 33 15 26Q1 37 -15 26"/>'
  const happy = '<path d="M-29 8Q-21 -15 -6 6Q-18 -1 -29 8Z"/>'
  const grin = `<path d="M-25 16Q0 24 25 16Q0 58 -25 16Z" stroke="${ink}" stroke-width="3"/>
    <path d="M-20 20Q0 25 20 20Q0 48 -20 20" fill="#fff"/>
    <path d="M-11 21L-9 30M10 21L9 30M0 22V34" stroke="${ink}" stroke-width="1.8"/>`
  const laugh = `<g class="mds-jaw">
    <path d="M-26 14Q0 21 26 14Q25 47 0 47T-26 14" stroke="#fff" stroke-width="7"/>
    <path d="M-26 14Q0 21 26 14Q25 47 0 47T-26 14"/>
    <path d="M-21 17Q0 22 21 17L19 24Q0 28 -19 24Z" fill="#fff"/>
    <path d="M-15 38Q0 24 15 38Q0 50 -15 38Z" fill="#ff5345"/></g>`
  const glint = '<path d="M0 -15L3 -3L13 0L3 3L0 15L-3 3L-13 0L-3 -3Z"/>'
  const stars = mirror(`<g transform="translate(-18 0)">
    <circle r="14"/><g class="mds-star" fill="#ffdb00" stroke="#ffbf00" stroke-width="3">${glint}
    <g fill="#fffde1" stroke="none" transform="scale(.78)">${glint}</g></g></g>`)
  const faces = {
    accueil: [mirror(socket),nose + mirror(cheek) + smile],
    salle: [mirror(socket), grin,
      '<path fill="#ff3929" d="M37 -37L54 -64L55 -48L69 -52L47 -26L49 -40Z"/>'],
    presentation: [socket + '<path d="M7 5Q15 -6 29 -6L16 3L30 7Q16 6 7 11Z"/>',
      '<path d="M-22 17Q-8 24 21 13Q18 40 -5 37Q-14 36 -22 17"/><path fill="#ff4939" d="M-9 30Q-3 25 10 29Q3 39 -9 30"/>',
      `<g fill="#ff382c" transform="translate(42 -38)">${glint}</g>`],
    training: [mirror('<path d="M-29 -10L-3 4L-29 12L-17 3Z"/>'),
      '<rect x="-23" y="16" width="46" height="18" rx="8"/><rect x="-19" y="19" width="38" height="12" fill="white" rx="5"/><path d="M-20 25H20M0 18V32M-10 18V32M10 18V32" stroke="#080808" stroke-width="2.4"/>',
      '<path d="M12 -29Q20 -25 22 -33M13 -21Q20 -23 20 -15M30 -25Q24 -26 26 -32M30 -21Q25 -21 25 -15" fill="none" stroke="#ff3929" stroke-width="3.7" stroke-linecap="round"/><path d="M-36 -30Q-52 -12 -40 -10T-36 -30" fill="#57dbff" stroke="#080808" stroke-width="2"/>'],
    action: [mirror('<g class="mds-pop"><ellipse cx="-18" cy="-2" rx="16" ry="17" fill="#fff" stroke="#080808" stroke-width="4"/><circle cx="-19" cy="-3" r="4"/></g>'),
      '<path d="M-17 21Q-13 11 11 16Q26 21 18 46Q15 54 -11 54Q-20 52 -17 21" stroke="#fff" stroke-width="7"/><path d="M-17 21Q-13 11 11 16Q26 21 18 46Q15 54 -11 54Q-20 52 -17 21"/><path d="M-12 21Q0 17 13 21L14 26H-13Z" fill="white"/><path class="mds-tongue" fill="#ff483b" stroke="#080808" stroke-width="3" d="M9 49Q8 31 -9 36L-39 48Q-43 55 -32 56Z"/>',
      '<path fill="#ff382c" d="M-39 -34L-54 -58L-42 -61ZM-31 -38L-34 -66L-22 -62Z"/>'],
    contact: [mirror(happy),laugh,mirror('<path fill="#ff382c" d="M30 23L45 14L43 22L57 23L38 30L41 24Z"/>')],
    offres: [stars,laugh,mirror(`<g fill="#ffe12c" class="mds-star"><g transform="translate(46 -42) scale(.8)">${glint}</g><g transform="translate(65 8) scale(.6)">${glint}</g></g>`)],
    bonus: [mirror('<g transform="translate(-18 0) rotate(-10)" stroke="#090909" stroke-width="4" fill="none"><path d="M-6 -12V12M-6 -11H0C11 -11 11 0 0 0H-6H0C13 0 13 12 0 12H-6M-1 -17V17"/></g>'),grin,mirror(`<g fill="#ffdf24" class="mds-star" transform="translate(36 -21)">${glint}</g>`)]
  }
  function emblem(face) {
    const [eyes,mouth,fx='']=faces[face] || faces.accueil
    return `<svg class="mds-emblem" aria-hidden="true" viewBox="-80 -72 160 144">
      <g fill="#fff" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round">
        <g class="mds-weights">${weights}</g>
        <path fill="none" stroke-width="14" d="M-25 -22L-28 -37Q-29 -56 -12 -56H12Q29 -56 28 -37L25 -22"/>
        <path fill="none" stroke="white" stroke-width="9" d="M-25 -22L-28 -37Q-29 -56 -12 -56H12Q29 -56 28 -37L25 -22"/>
        <path d="M-19 29C-52 10 -37 -36 0 -36S52 10 19 29C10 50 -10 50 -19 29Z"/>
      </g>
      <path d="M-30 -10Q-23 -24 -8 -29Q-19 -22 -23 -10Z" fill="#ddd"/>
      <g fill="${ink}"><g class="mds-eyes">${eyes}</g>${mouth}${fx}</g>
    </svg>`
  }
  document.querySelectorAll('[data-pose]').forEach(node=>node.innerHTML=emblem(node.dataset.pose))
  if (!document.querySelector('main > #accueil')) return

  const rail=document.createElement('aside')
  rail.className='mds-rail mds-start'
  rail.setAttribute('aria-label','Progression dans la page')
  rail.innerHTML=`<div class="mds-map"><div class="mds-route"></div></div>
    <div class="mds-carriage"><span class="mds-impact" aria-hidden="true"><svg viewBox="0 0 160 60"><path d="M56 48 8 15 18 32 0 29 38 47 30 37ZM42 23 25 0 28 12ZM101 49 146 16 140 30 160 22 127 48 130 38ZM117 23 132 0 130 11ZM67 54 30 54 47 59ZM92 54 132 54 110 59Z"/></svg></span><button type="button" class="mds-buddy" aria-label="Faire réagir le crâne de Mine.D.Set">
      <span class="mds-face"></span></button></div>`
  document.body.append(rail)
  const map=rail.querySelector('.mds-map'), route=rail.querySelector('.mds-route')
  const wagon=rail.querySelector('.mds-carriage'), buddy=rail.querySelector('button'), face=rail.querySelector('.mds-face')
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let sections=[], stops=[], links=[], active=-1, frame=0, dirty=true, surprise, lastTap=0, bonus=false
  const main=document.querySelector('main')
  function measure(){
    const candidates=[...main.querySelectorAll(':scope > section[id]')].filter(s=>s.getClientRects().length)
    const max=Math.max(0,document.documentElement.scrollHeight-innerHeight)
    stops=candidates.map((s,i)=>i===0?0:Math.min(max,s.getBoundingClientRect().top+scrollY-innerHeight*.39))
    // Laisser un palier à chaque chapitre, même si les derniers sont courts.
    for(let i=stops.length-2;i>0;i--) stops[i]=Math.max(0,Math.min(stops[i],stops[i+1]-Math.min(96,max/stops.length)))
    if (sections.length===candidates.length && candidates.every((s,i)=>s===sections[i])) return
    sections=candidates
    active=-1
    map.querySelectorAll('a').forEach(el=>el.remove())
    links=sections.map((s,i)=>{
      const link=document.createElement('a')
      const title=s.querySelector('h2,h1')?.textContent.replace(/\.$/,'')||s.id
      link.href='#'+s.id
      link.setAttribute('aria-label',title)
      link.dataset.name=title
      link.textContent=String(i).padStart(2,'0')
      link.style.top=i/(sections.length-1)*100+'%'
      map.append(link)
      return link
    })
  }
  function react(pose,direction=1,enter=true){
    face.innerHTML=emblem(pose)
    rail.dataset.pose=pose
    const impact=rail.querySelector('.mds-impact')
    impact.getAnimations().forEach(a=>a.cancel())
    buddy.getAnimations().forEach(a=>a.cancel())
    if(reduce.matches || !enter)return
    const escape=['presentation','action','contact','bonus'].includes(pose)
    const turns=pose==='offres'?720:360
    const arc=pose==='offres'?1.26:1
    // Les angles restent continus pour effectuer un tour complet dans chaque sens.
    const key=(offset,x,y,angle,sx=1,sy=sx,easing='linear')=>({
      offset,easing,transform:`translate(${x}%,${y*direction}%) rotate(${angle*direction}deg) scale(${sx},${sy})`
    })
    const outside=130+100*(innerWidth-buddy.parentElement.getBoundingClientRect().right)/buddy.offsetWidth
    const launch=escape ? [
      key(.08,-12,9,-18,1.27,.69,'ease-in'),
      key(.23,outside,-84,132,.92,1.14),
      key(.32,outside+12,-72,191,1,1,'ease-out'),
      key(.49,-62,-41,294,1.15,1.15,'ease-in')
    ] : [
      key(.09,3,14,15,1.29,.65,'ease-out'),
      key(.26,-62*arc,-104*arc,turns*.29,.94,1.1),
      key(.37,-82*arc,-117*arc,turns*.49,1.16,1.16,'ease-in'),
      key(.50,-43*arc,-68,turns*.77,.96,1.14)
    ]
    const duration=pose==='offres'?1380:escape?1220:1080
    impact.animate([
      {opacity:0,transform:'scale(.42)'},
      {opacity:1,transform:'scale(1)',offset:.22},
      {opacity:0,transform:'scale(1.38) translateY(-12%)'}
    ],{delay:duration*.57,duration:245})
    buddy.animate([
      key(0,0,0,0),...launch,
      key(.60,0,16,turns+12,1.32,.62,'ease-out'),
      key(.74,-27,-43,turns-22,1.03,1.1,'ease-in'),
      key(.84,0,9,turns+8,1.17,.82,'ease-out'),
      key(.92,-7,-13,turns-5,.96,1.07,'ease-in'),
      key(1,0,0,turns)
    ],{duration})
  }
  function update(){
    frame=0
    if(dirty){measure();dirty=false}
    const y=Math.max(0,scrollY)
    let i=0
    while(i+1<stops.length && y>=stops[i+1]-.5)i++
    const part=i===stops.length-1?0:Math.max(0,Math.min(1,(y-stops[i])/(stops[i+1]-stops[i])))
    // Le crâne parcourt une partie du trajet puis bondit vers le repère suivant.
    const travel=Math.max(0,1-(buddy.offsetHeight*.57+25)*(sections.length-1)/Math.max(1,rail.clientHeight))
    const pos=(i+part*Math.min(.32,travel))/(sections.length-1)
    wagon.style.top=(pos*100)+'%'
    route.style.setProperty('--done',pos)
    rail.classList.toggle('mds-start',i===0)
    if(i===active)return
    clearTimeout(surprise)
    rail.classList.remove("mds-cheer")
    react(sections[i].id,i>active?1:-1,active!==-1)
    active=i
    links.forEach((a,n)=>{
      a.classList.toggle('passed',n<i)
      if(n===i)a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    })
  }
  function schedule(resize=false){
    dirty ||= resize
    if(!frame) frame=requestAnimationFrame(update)
  }
  buddy.addEventListener('click',()=>{
    const now=performance.now()
    bonus=(now-lastTap<3000 && rail.dataset.pose==='offres')
    lastTap=now
    clearTimeout(surprise)
    rail.classList.add("mds-cheer")
    react(bonus?'bonus':'offres')
    surprise=setTimeout(()=>{rail.classList.remove("mds-cheer"); react(sections[active].id)},2400)
  })
  addEventListener('scroll',()=>schedule(),{passive:true})
  addEventListener('resize',()=>schedule(true))
  addEventListener('pageshow',()=>schedule(true))
  const observer=new ResizeObserver(()=>schedule(true))
  observer.observe(main)
  new MutationObserver(()=>schedule(true)).observe(main,{childList:true})
  update()
})()

