import {areas, sequence, reference, shell} from '../modern/content/catalog.js'
import {createProgress} from '../modern/lib/progress.js'
import {createNarration} from '../modern/lib/narration.js'
import {icon} from '../modern/lib/icons.js'

const phone = document.querySelector('#phone')
const tabs = document.querySelector('#tabs')
const sheet = document.querySelector('dialog')
const progress = createProgress()
const assets = hash => /\.wav$/i.test(hash) ? '../modern/audio/'+hash.replace(/\.wav$/i,'.m4a') : '../assets/'+hash
const audio = createNarration(assets)
const chapters = sequence()
const items = [...chapters.map(entry=>entry.item), ...reference]
const saved = new Set(JSON.parse(localStorage.getItem('aes-stars') || '[]'))
const paths = {
  Explore:'M3 10 12 2l9 8v11h-6v-7H9v7H3Z',
  Search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  Library:'M3 4h5q4 0 4 3 0-3 4-3h5v15h-5q-4 0-4 2-1-2-4-2H3ZM12 7v14',
  Saved:'M5 3h14v18l-7-5-7 5Z',
  Progress:'M12 3a9 9 0 1 0 9 9M8 11l4 4 9-11',
  back:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7', info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7v.5'
}
const glyph = name=>`<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[name]}"/></svg>`
const navigate = hash=>location.hash=hash
const reducedMotion = ()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const data = async movie=>(await fetch('../data/'+movie.toUpperCase()+'.json')).json()
const context = {assets,rawAsset:hash=>'../assets/'+hash,video:name=>'../modern/video/'+name,data,navigate,progress,audio,icon,reducedMotion}
const rows = list=>list.map(item=>`<a class="entry" href="${item.route}"><span>${item.title}</span>${progress.isDone(item.id)?glyph('Progress'):glyph('next')}</a>`).join('')
const group = area=>chapters.filter(entry=>entry.area?.id===area.id).map(entry=>entry.item)
const back = `<button class="orb" data-back aria-label="Back">${glyph('back')}</button>`
const photo = area=>'../modern/'+area.image
const heading = title=>`<h1 class="large">${title}</h1>`
const cards = ()=>areas.map(area=>`<a class="photo" href="#/area/${area.id}"><img src="${photo(area)}"><span>${area.name}<small>${group(area).length} activities</small></span>${glyph('next')}</a>`).join('')
let cleanup, generation=0, returning=false
const stack=[]
function present(content){
  sheet.innerHTML=`<button class="dismiss" aria-label="Close">×</button>${content}`
  sheet.querySelector('button').onclick=()=>sheet.close()
  sheet.showModal()
}
function pop(){
  if(stack.length>1){ returning=true; history.back() }
  else navigate('#/Explore')
}
async function render(){
  const current=++generation
  cleanup?.(); cleanup=null
  sheet.close()
  const hash=location.hash||'#/Explore'
  const [route,...params]=hash.slice(2).split('/')
  const item=items.find(candidate=>candidate.route===hash)
  const area=areas.find(candidate=>candidate.id===params[0])
  const reverse=returning||stack.at(-2)===hash
  returning=false
  if(reverse) stack.pop(); else stack.push(hash)
  const tabNames=Object.keys(paths).slice(0,5)
  tabs.innerHTML=tabNames.map(name=>`<a href="#/${name}" ${name===route?'aria-current="page"':''}>${glyph(name)}${name}</a>`).join('')
  phone.removeAttribute('data-ready')
  const page=document.createElement('section')
  page.className='view'
  phone.replaceChildren(page)
  scrollTo(0,0)
  if(!reducedMotion()) page.animate([{opacity:.4,transform:`translateX(${reverse?-20:35}%)`}, {opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'})
  const resume=items.find(candidate=>candidate.route===localStorage.getItem('aes-last'))||items[0]
  if(item){
    localStorage.setItem('aes-last',hash)
    page.innerHTML=`<header class="bar">${back}<button data-source>1998 original</button><button class="orb" data-star aria-label="Bookmark" aria-pressed="${saved.has(hash)}">${glyph('Saved')}</button></header><article id="activity"></article>`
    page.querySelector('[data-star]').onclick=event=>{
      if(saved.has(hash)) saved.delete(hash); else saved.add(hash)
      localStorage.setItem('aes-stars',JSON.stringify([...saved]))
      event.currentTarget.setAttribute('aria-pressed',saved.has(hash))
    }
    page.querySelector('[data-source]').onclick=()=>present(heading('Original screens')+movieRows(item.movies||[]))
    const screen=await import(`../modern/screens/${['bibliography','credits'].includes(route)?'reference':route}.js`)
    if(current!==generation)return
    const dispose=await screen.mount(page.querySelector('article'),{...context,route,params:params.length?params:[route],prevRoute:null})
    if(current!==generation){dispose?.();return}
    cleanup=dispose
  }else if(route==='area'&&area){
    page.innerHTML=`<div class="hero"><img src="${photo(area)}">${back}</div><div class="paper">${heading(area.name)}${rows(group(area))}</div>`
  }else if(route==='Search'){
    page.innerHTML=heading('Search')+'<input type="search" placeholder="Search the course" aria-label="Search the course"><div id="results"></div>'
    const input=page.querySelector('input')
    input.oninput=()=>{
      const query=input.value.trim().toLowerCase()
      page.querySelector('#results').innerHTML=rows(items.filter(candidate=>[candidate.title,...candidate.movies||[]].join(' ').toLowerCase().includes(query)))||'<p>No matching activities.</p>'
    }; input.oninput()
  }else if(route==='Library'){
    page.innerHTML=heading('Library')+rows(reference)+'<a class="entry" href="#/archive">1998 screen index'+glyph('next')+'</a>'+rows(chapters.map(entry=>entry.item))
  }else if(route==='archive'){
    page.innerHTML=back+heading('1998 screen index')+movieRows(Object.keys(await (await fetch('movies.json')).json()))
  }else if(route==='movie'&&/^[A-Z0-9]+$/.test(params[0])){
    page.innerHTML=back+heading(params[0])+`<iframe title="Original CD-ROM" src="../1998/?m=${params[0]}&autostart&mute"></iframe><a class="entry" href="../1998/?m=${params[0]}&autostart">Open full player ${glyph('next')}</a>`
  }else if(route==='Saved'){
    page.innerHTML=heading('Saved')+(rows(items.filter(candidate=>saved.has(candidate.route)))||`<div class="empty">${glyph('Saved')}<h2>Keep a place</h2><p>Tap the bookmark in any activity to find it here.</p><a class="cta" href="#/Library">Browse library</a></div>`)
  }else if(route==='Progress'){
    const done=chapters.filter(entry=>progress.isDone(entry.item.id))
    page.innerHTML=heading('Progress')+`<h2>${done.length} of ${chapters.length} complete</h2><progress value="${done.length}" max="${chapters.length}"></progress>`+rows(chapters.map(entry=>entry.item))
  }else{
    page.innerHTML=`<div class="hero"><img src="../modern/img/hero.jpg"><button class="orb" data-info aria-label="About">${glyph('info')}</button></div><div class="paper"><small>THE TORONTO HOSPITAL · 1998</small>${heading('Aspects of<br>Electrosurgery')}<a class="cta" href="${resume.route}">${localStorage.getItem('aes-last')?'Continue':'Start course'} ${glyph('next')}</a><h2>Explore by area</h2>${cards()}</div>`
    page.querySelector('[data-info]').onclick=()=>present(heading('About')+'<p>Historical educational material from the 1998 CD-ROM. Not current clinical guidance.</p>'+rows(reference)+'<a class="entry" href="../">All editions</a>')
  }
  if(current===generation)phone.dataset.ready=hash
}
function movieRows(movies){return movies.map(movie=>`<a class="entry" href="#/movie/${movie}">${movie} ${shell[movie]||''}${glyph('next')}</a>`).join('')}
document.addEventListener('click',event=>{
  if(event.target.closest('[data-back]'))pop()
  if(event.target===sheet)sheet.close()
})
let origin
phone.addEventListener('touchstart',event=>{origin=event.touches[0]},{passive:true})
phone.addEventListener('touchend',event=>{
  const end=event.changedTouches[0]
  if(origin?.clientX<30&&end.clientX-origin.clientX>90&&Math.abs(end.clientY-origin.clientY)<60)pop()
})
addEventListener('hashchange',render)
render()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
