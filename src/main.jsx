import React, {useEffect, useState, useRef, createContext, useContext} from 'react'
import {createRoot} from 'react-dom/client'
import {chapters, artifacts, moments, gallery, reading, layers} from './archive'
import sizes from './dimensions.json'
import sources from './sources.json'
import {useMotion} from './motion'
import '@fontsource/anton/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './styles.css'

const Exhibit = createContext(null)
const media = id => '/media/'+id+'.webp'

function Globe(){
  return <svg className="globe" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7">
    <g transform="rotate(-29 24 24)">
      <circle cx="24" cy="24" r="22"/>
      <ellipse cx="24" cy="24" rx="12.5" ry="22"/>
      <path d="M24 2v44M2 24h44M5 13q19 6 38 0M5 35q19-6 38 0"/>
    </g>
  </svg>
}
function Brand(){
  return <a className="brand" href="#opening" aria-label="First Packet, back to top"><Globe/><span>First Packet</span></a>
}
function Header(){
  const show=useContext(Exhibit)
  return <header className="mast">
    <div className="bar">
      <Brand/>
      <button className="index mono" onClick={()=>show('index')} aria-haspopup="dialog">Index <span aria-hidden="true"/></button>
    </div><div className="progress"/>
  </header>
}
function Label({num}){
  return <div className="label mono"><span>0{num} / 08</span><i/>{chapters[num-1][1]}</div>
}
function Picture({id, className='',mask=false, caption, children}){
  const show=useContext(Exhibit)
  return <figure className={className}>
    <button className={'viewer'+(mask?' mask':'')} onClick={()=>show(id)} aria-label={'Enlarge '+artifacts[id][0]} aria-haspopup="dialog">
      <img src={media(id)} width={sizes[id][0]} height={sizes[id][1]} alt={artifacts[id][1]} loading={id==='kleinrock'?'eager':'lazy'} decoding="async"/>{children}
    </button>
    {caption && <figcaption className="mono">{caption}</figcaption>}
  </figure>
}
function Opening(){
  return <section id="opening" aria-label="Prologue" className="hero dark">
    <div className="hero-photo">
      <img src={media('mainframe')} srcSet={media('mainframe-small')+' 1180w, '+media('mainframe')+' 2000w'} sizes="(max-width: 700px) 130vw, 100vw" alt={artifacts.mainframe[1]} fetchPriority="high"/>
    </div>
    <div className="hero-content">
      <Label num={1}/>
      <h1>{['Before','Everything','Was connected'].map((line,i)=><span key={line}><b>{line}{i===2&&<em>.</em>}</b>{' '}</span>)}</h1>
      <p>A brief history of the network<br/> that changed everything.</p>
    </div>
    <a href="#beginning" className="explore mono">
      <span aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 2v19m-7-7 7 7 7-7"/></svg></span>Scroll to explore
    </a>
    <div className="start-year" aria-label="1969"><span>1969</span>
      <div className="ticks" aria-hidden="true">{Array.from({length:41},(_,i)=><i key={i}/>)}</div>
    </div>
  </section>
}
function Beginning(){
  return <section id="beginning" className="paper padded">
    <Label num={2}/>
    <div className="origin-head">
      <h2 className="date reveal">1969</h2>
      <div><p className="mono">29 October &nbsp; / &nbsp; 22:30<br/>Los Angeles, California</p>
      <h3 className="serif reveal">Two letters<br/>made it through.</h3></div>
    </div>
    <div className="origin-grid">
      <div className="evidence">
        <Picture id="kleinrock" mask caption="Leonard Kleinrock & the IMP  /  UCLA"/>
        <Picture id="log" className="note" caption="Excerpt  /  IMP log"/>
      </div>
      <div className="copy">
        <p>Charley Kline sat at a terminal at UCLA and tried to type LOGIN on a computer at Stanford Research Institute, hundreds of miles away.</p>
        <p>The L arrived. So did the O. Then the system crashed. An hour later, the full word went through.</p>
        <p>Funded by the U.S. Department of Defense, ARPANET let researchers share computers by splitting data into small packets. By December, four sites were connected.</p>
      </div>
    </div>
    <aside className="bridge"><span className="mono">01 Jan 1983 &nbsp; / &nbsp; TCP/IP</span>
    <p>ARPANET adopted a common set of rules for exchanging packets. Now independent networks could speak the same language.</p></aside>
  </section>
}
function Web(){
  return <section id="web" className="paper">
    <div className="portrait"><Picture id="tim" mask caption="Tim Berners-Lee  /  CERN, Switzerland"/></div>
    <div className="web-copy">
      <Label num={3}/>
      <span className="mono web-date">1989 — 1991</span>
      <h2 className="reveal">The World<br/><em>Wide Web</em></h2>
      <p>At CERN, physicists kept information on incompatible computers. In 1989, Tim Berners-Lee proposed a way to link their documents across the internet.</p>
      <p>By the end of 1990 he had built a browser and a server. In 1991 he invited the wider internet to try the Web. The first site explained how to make another one.</p>
      <div className="first-site">
        <Picture id="first" className="site-preview"/>
        <div><span className="mono">The first website</span>
        <a href="https://info.cern.ch/hypertext/WWW/TheProject.html" target="_blank" rel="noreferrer">info.cern.ch</a></div>
      </div>
    </div>
  </section>
}
function DialUp(){
  const rail=useRef(null)
  const [current,setCurrent]=useState(0)
  function move(index){
    const strip=rail.current
    const target=strip.children[index]
    const progress=(target.offsetLeft-strip.children[0].offsetLeft)/(strip.scrollWidth-strip.parentElement.clientWidth)
    if(strip.closest('.horizontal')){
      const section=strip.closest('section')
      window.scrollTo({top:section.offsetTop+(section.offsetHeight-innerHeight)*Math.min(1,progress),behavior:'smooth'})
    }else{
      strip.parentElement.scrollTo({left:target.offsetLeft-strip.children[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
    }
  }
  useEffect(()=>{
    const strip=rail.current
    const update=()=>{
      const distance=strip.parentElement.getBoundingClientRect().left-strip.getBoundingClientRect().left
      const unit=strip.children[1].offsetLeft-strip.children[0].offsetLeft
      setCurrent(Math.max(0,Math.min(3,Math.round(distance/unit))))
    }
    const observer=new MutationObserver(update)
    observer.observe(strip,{attributes:true,attributeFilter:['style']})
    strip.parentElement.addEventListener('scroll',update)
    window.addEventListener('resize',update)
    return ()=>{observer.disconnect(); strip.parentElement.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
  },[])
  return <section id="dial-up" className="paper">
    <div className="era">
      <Label num={4}/>
      <div className="era-heading"><h2 className="reveal">Going <i>online.</i></h2><span className="mono">1990s</span></div>
      <div className="window">
        <div className="strip" ref={rail}>{gallery.map(([id,stamp,description],i)=>
          <article key={id} onFocus={e=>{if(e.target.matches(':focus-visible'))move(i)}}>
            <Picture id={id}><span className="tag mono">{stamp}</span></Picture>
            <div><h3>{artifacts[id][0]}</h3><p>{description}</p></div>
          </article>)}
        </div>
      </div>
      <div role="group" className="controls mono" aria-label="Choose a gallery image">
        {gallery.map(([id],i)=><button key={id} onClick={()=>move(i)} aria-current={i===current?'step':undefined} aria-label={artifacts[id][0]}>0{i+1}</button>)}
      </div>
    </div>
  </section>
}
function Social(){
  return <section id="social" className="padded paper">
    <Label num={5}/>
    <div className="social-title">
      <h2 className="reveal">The social<br/><em>revolution.</em></h2>
      <p>First you could find a page. Then you could find a person. By the mid-2000s, you could open a browser and see what your friends had done all day.</p>
    </div>
    <div className="feed">
      <div className="stack" aria-hidden="true">{moments.map(([,id],i)=>
        <img key={id} src={media(id)} loading="lazy" alt="" style={{'--angle':[-5,4,-3,3][i]+'deg'}}/>)}</div>
      <ol>{moments.map(([year,id,copy])=><li className="moment" key={id}>
        <div className="date">{year}</div>
        <h3>{artifacts[id][0]}</h3>
        <p>{copy}</p><Picture id={id} className="small-screen"/>
        <Inspect id={id}/>
      </li>)}</ol>
    </div>
  </section>
}
function Inspect({id}){
  const show=useContext(Exhibit)
  return <button className="inspect mono" onClick={()=>show(id)}>View screenshot</button>
}
function Mobile(){
  return <section id="mobile" className="dark">
    <img className="crowd" loading="lazy" src={media('concert')} alt={artifacts.concert[1]}/>
    <div className="mobile-copy">
      <Label num={6}/>
      <span className="mono">2010s</span>
      <h2 className="reveal">Always<br/>within<br/>reach<em>.</em></h2>
      <p>Before leaving home, you used to print directions. Now a map moved with you. As smartphones spread, the same device became a camera, a ticket and a way to share a moment before it ended.</p>
    </div>
    <div className="screens"><Picture id="mobile" className="phone-grid"/><Picture id="mobile" className="phone-feed" caption="Instagram  /  iOS, 2011"/></div>
  </section>
}
function Today(){
  const [open,choose]=useState(0)
  return <section id="today" className="padded">
    <Label num={7}/>
    <div className="now-title"><h2 className="reveal">Behind<br/>the <i>screen.</i></h2><span className="date">2020s</span></div>
    <div className="systems">
      <div className="hardware"><Picture id="servers" mask caption="Data centre  /  Server racks"/><Picture id="network" className="inset"/></div>
      <div className="topics">{layers.map(([title,body],i)=><div key={title}>
        <h3><button aria-expanded={i===open} aria-controls={'layer'+i} onClick={()=>choose(open===i?-1:i)}>{title}<span aria-hidden="true">{i===open?'−':'+'}</span></button></h3>
        <p id={'layer'+i} hidden={i!==open}>{body}</p>
      </div>)}</div>
    </div>
  </section>
}
function End(){
  const show=useContext(Exhibit)
  return <section className="dark end" id="epilogue">
    <Label num={8}/>
    <h2 className="reveal">We built a network.<br/>It built a new world<em>.</em></h2>
    <p>From a military experiment to the world that never sleeps.</p>
    <nav className="last-line" aria-label="Final timeline">{chapters.slice(1,-1).map(([id,name,date])=>
      <a href={'#'+id} key={id}><b>{date}</b><span className="mono">{name}</span></a>)}</nav>
    <footer className="mono"><Brand/><button onClick={()=>show('sources')}>Sources & credits</button><a href="#opening">Back to top</a></footer>
  </section>
}
function Dialog({page,close}){
  const ref=useRef(null)
  useEffect(()=>{
    const dialog=ref.current
    dialog.showModal()
    document.body.style.overflow='hidden'
    return ()=>{dialog.close();document.body.style.overflow=''}
  },[])
  const art=artifacts[page]
  return <dialog ref={ref} aria-label={art?art[0]:page} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
    <div className={'sheet '+(art?'lightbox':'')}>
      <div className="dialog-top mono"><span>{art?'Image archive':page==='index'?'Chapter index':'Sources & credits'}</span><button onClick={close}>Close <b aria-hidden="true">×</b></button></div>
      {page==='index' && <nav>{chapters.map(([id,name,date],i)=><a key={id} onClick={close} href={'#'+id}>
        <span className="mono">0{i+1}</span>{name}<span className="mono">{date}</span>
      </a>)}</nav>}
      {page==='sources' && <div className="credits"><h2>Further reading</h2>{reading.map(([title,url])=><a key={url} target="_blank" rel="noreferrer" href={url}>{title}</a>)}
        <h2>Image sources</h2>{Object.entries(artifacts).map(([id,[title,,credit]])=><a key={id} href={sources[id]} target="_blank" rel="noreferrer">{title} · {credit}</a>)}</div>}
      {art && <><img src={media(page)} alt={art[1]}/><h2>{art[0]}</h2><p>{art[1]}</p><a className="mono" href={sources[page]} target="_blank" rel="noreferrer">{art[2]}</a></>}
    </div>
  </dialog>
}
function App(){
  const [page,show]=useState(null)
  useMotion()
  return <Exhibit.Provider value={show}>
    <a href="#beginning" className="skip">Skip prologue</a>
    <Header/>
    <main><Opening/><Beginning/><Web/><DialUp/><Social/><Mobile/><Today/><End/></main>
    {page && <Dialog page={page} close={()=>show(null)}/>}
  </Exhibit.Provider>
}
createRoot(document.getElementById('root')).render(<App/>)
