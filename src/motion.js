import {useLayoutEffect} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useMotion(){
  useLayoutEffect(()=>{
    const mast=document.querySelector('.mast')
    const progress=document.querySelector('.progress')
    const mm=gsap.matchMedia()
    const ctx=gsap.context(()=>{
      ScrollTrigger.create({start:0,end:'max',onUpdate:self=>{
        mast.classList.toggle('compact',scrollY>70)
        progress.style.transform='scaleX('+self.progress+')'
      }})
      mm.add('(prefers-reduced-motion: no-preference)',()=>{
        gsap.timeline({defaults:{ease:'power3.out'}})
          .from('.hero h1 b',{yPercent:111,stagger:.085,duration:.76})
          .from('.hero-content p',{opacity:0,y:10,duration:.55},.48)
          .from('.start-year',{opacity:0,y:12,duration:.6},.63)
        gsap.to('.hero-photo',{yPercent:15,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
        gsap.utils.toArray('.reveal').forEach(el=>{
          gsap.from(el,{y:36,opacity:0,ease:'power3.out',duration:.85,scrollTrigger:{trigger:el,start:'top 95%',once:true}})
        })
        gsap.utils.toArray('.mask').forEach(el=>{
          const timeline=gsap.timeline({scrollTrigger:{trigger:el,start:'top 97%',end:'top 46%',scrub:.5}})
          timeline.from(el,{clipPath:'inset(0% 0% 100% 0%)',ease:'power1.out'})
            .from(el.querySelector('img'),{scale:1.09,ease:'none'},0)
        })
        gsap.fromTo('.crowd',{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:'#mobile',start:'top bottom',end:'bottom top',scrub:true}})
        gsap.fromTo('.screens',{yPercent:11},{yPercent:-10,ease:'none',scrollTrigger:{trigger:'#mobile',start:'top bottom',end:'bottom top',scrub:true}})
      })
      mm.add('(min-width: 701px) and (prefers-reduced-motion: no-preference)',()=>{
        const photos=gsap.utils.toArray('.stack img')
        gsap.utils.toArray('.moment').slice(1).forEach((el,i)=>{
          gsap.from(photos[i+1],{yPercent:38,rotate:14,opacity:0,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 62%',end:'top 40%',scrub:.35}})
        })
      })
      mm.add('(min-width: 940px) and (min-height: 730px) and (prefers-reduced-motion: no-preference) and (pointer:fine)',()=>{
        const section=document.querySelector('#dial-up')
        const strip=section.querySelector('.strip')
        const distance=()=>strip.scrollWidth-strip.parentElement.clientWidth
        function resize(){
          section.style.height=(distance()+innerHeight)+'px'
        }
        section.classList.add('horizontal')
        strip.parentElement.scrollLeft=0
        resize()
        ScrollTrigger.addEventListener('refreshInit',resize)
        gsap.to(strip,{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:section,start:'top top',end:'bottom bottom',scrub:.4,invalidateOnRefresh:true}})
        return ()=>{
          ScrollTrigger.removeEventListener('refreshInit',resize)
          section.removeAttribute('style')
          section.classList.remove('horizontal')
        }
      })
    })
    document.fonts.ready.then(()=>ScrollTrigger.refresh())
    const topics=document.querySelector(".topics")
    const onToggle=()=>requestAnimationFrame(()=>ScrollTrigger.refresh())
    topics.addEventListener("click",onToggle)
    return ()=>{topics.removeEventListener("click",onToggle);mm.revert();ctx.revert()}
  },[])
}
