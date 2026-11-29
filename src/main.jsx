import React from 'react';
import {createRoot} from 'react-dom/client';
import {BookOpen, ArrowRight, Check, Target, ChartNoAxesCombined, RotateCcw, Menu, X, Sparkles, ChevronRight, ChevronLeft, ArrowUp} from 'lucide-react';
import './style.css';
const courses=[{"name": "CompTIA A+", "label": "IT support", "badge": "cert-a-plus.png", "overview": "A+ covers the foundations of supporting computers and users. Earning the certification requires passing both Core 1 and Core 2.", "topics": ["Hardware, mobile devices, and networking basics", "Operating systems, security, and troubleshooting", "Professional support and operational procedures"], "why": "Build a foundation for diagnosing everyday technical issues and helping people use their devices. These skills are relevant to help desk and desktop support work.", "url": "https://www.comptia.org/en-us/certifications/a/"}, {"name": "CompTIA Network+", "label": "Networking", "badge": "cert-network-plus.png", "overview": "Network+ focuses on the knowledge needed to configure, maintain, and troubleshoot networks across different technologies.", "topics": ["Network connectivity and infrastructure", "Network operations and security", "Troubleshooting connection problems"], "why": "Understand how devices communicate and develop a structured approach to connectivity problems. Networking knowledge supports both IT support and infrastructure work.", "url": "https://www.comptia.org/en-us/certifications/network/"}, {"name": "CompTIA Security+", "label": "Cybersecurity", "badge": "cert-security-plus.png", "overview": "Security+ assesses foundational skills used to protect systems, identify threats, and manage security risks.", "topics": ["Threats, attacks, and vulnerabilities", "Access control and data protection", "Risk management and security practices"], "why": "Develop the security awareness needed to recognize risks and help protect users, systems, and information. It provides a foundation for further cybersecurity learning.", "url": "https://www.comptia.org/en-us/certifications/security/"}, {"name": "Cisco CCNA", "label": "200-301 \u00b7 Networking", "badge": "cert-ccna.png", "overview": "CCNA validates the skills to install, operate, and troubleshoot small to medium-sized enterprise networks.", "topics": ["Network fundamentals and network access", "IP connectivity and IP services", "Security fundamentals, automation, and programmability"], "why": "Go deeper on switching, routing, and network security. CCNA is a widely recognized starting point for network engineering and infrastructure roles.", "url": "https://www.cisco.com/go/ccna"}, {"name": "Microsoft Azure Fundamentals", "label": "AZ-900 \u00b7 Cloud fundamentals", "badge": "cert-azure.png", "overview": "AZ-900 assesses foundational knowledge of cloud computing and Microsoft Azure.", "topics": ["Cloud concepts", "Azure architecture and services", "Azure management and governance"], "why": "Learn the language of cloud computing and how core Azure services fit together. It is a starting point for exploring more advanced Azure learning paths.", "url": "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/"}];
function Logo(){return <a className="logo" href="#top" aria-label="Study Buddy home"><img className="brand-logo" src={`${import.meta.env.BASE_URL}images/study-buddy-logo.png`} alt="Study Buddy book mascot logo"/><span>study<span className="gradient-text">buddy</span><small>LEARN. PRACTICE. GROW.</small></span></a>}
function Phones(){const img=n=>`${import.meta.env.BASE_URL}images/${n}`;return <div className="hx" aria-label="Study Buddy iPhone app screenshots"><div className="hx-stage"><div className="hx-halo"/><div className="hx-ring hx-ring1"/><div className="hx-ring hx-ring2"/>
<div className="hx-phone hx-right"><div className="hx-island"/><div className="hx-screen"><img src={img('app-progress.jpg')} alt="Study Buddy Progress screen with timed exam score trend"/></div></div>
<div className="hx-phone hx-left"><div className="hx-island"/><div className="hx-screen"><img src={img('app-learn.jpg')} alt="Study Buddy A+ lessons screen showing Core 1 modules and course progress"/></div></div>
<div className="hx-phone hx-front"><div className="hx-island"/><div className="hx-screen"><img src={img('app-home.jpg')} alt="Study Buddy home screen with the daily study plan and next Security+ lesson"/></div></div>
<div className="hx-pill" aria-hidden="true"><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5eead4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg></i>Exam simulator ready</div>
<div className="hx-card hx-c1" aria-hidden="true"><span className="hx-ic hx-ic-violet"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5b3fd6" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg></span><span><b>Smart Review</b><small>Weak spots come back</small></span></div>
<div className="hx-card hx-c2" aria-hidden="true"><span className="hx-ic hx-ic-dark"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#68ebd2" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg></span><span><b>Daily challenge unlocked</b><small>New set every day at 8:00 AM</small></span></div>
<div className="hx-card hx-c3" aria-hidden="true"><span className="hx-ic hx-ic-glass"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span><span><b>Chapter complete</b><small>A+ Core 1 · Mobile devices</small></span></div>
</div></div>}
function MailerLiteForm(){
 const frameRef = React.useRef(null);
 const [height,setHeight] = React.useState(330);
 React.useEffect(()=>{
  const resize = (event) => {
   if(event.origin !== window.location.origin || event.source !== frameRef.current?.contentWindow) return;
   if(event.data?.type === 'studybuddy-form-height' && Number.isFinite(event.data.height)) setHeight(Math.max(220,Math.min(1200,event.data.height)));
  };
  window.addEventListener('message',resize);
  return ()=>window.removeEventListener('message',resize);
 },[]);
 return <div className="mailerlite-signup"><iframe ref={frameRef} className="signup-frame" title="Study Buddy email signup" src={`${import.meta.env.BASE_URL}signup.html?v=collected-layout-4`} style={{height}} /></div>;
}
function FeatureCarousel(){
 const track=React.useRef(null);
 const [active,setActive]=React.useState(0);
 const activeRef=React.useRef(0);
 const dialogRef=React.useRef(null);
 const [expanded,setExpanded]=React.useState(null);
 const features=[
  {title:'Learn in micro-lessons',description:'Clear, bite-sized lessons with tappable tech terms, memory aids, and a built-in glossary.',image:'benefit-lesson.jpg',alt:'Study Buddy A+ lesson on ports and protocols with underlined tech terms and a Know these by heart callout.',view:'lesson'},
  {title:'Practice with purpose',description:'Five question types, instant feedback, and an explanation for every answer—so you learn why, not just what.',image:'benefit-feedback.jpg',alt:'A+ practice question about a laser printer with the correct answer selected and a Correct, here’s why explanation.',view:'feedback'},
  {title:'Timed exam simulators',description:'Rehearse test day with full timed practice exams, including separate A+ Core 1 and Core 2 simulators.',image:'benefit-simulator.jpg',alt:'Study Buddy full simulator card for the A+ 220-1201 and 220-1202 practice exam with 40 questions in 60 minutes.',view:'exam-simulator'},
  {title:'See what you’ve mastered',description:'Smart Review brings back weak spots, while the mastery map shows progress for every exam domain.',image:'benefit-mastery.jpg',alt:'Study Buddy Question mastery card and Mastery map showing A+ domains with mastered and review counts.',view:'mastery'},
  {title:'Flashcards for active recall',description:'Flip through flashcards by domain to test yourself before you peek at the answer.',image:'benefit-flashcards.jpg',alt:'Study Buddy A+ flashcard asking to explain SO-DIMM with the answer revealed.',view:'flashcards'},
  {title:'Quick references and exam traps',description:'Review a chapter in minutes with memory cues, key facts, and the common traps exams like to test.',image:'benefit-quick-reference.jpg',alt:'Study Buddy quick reference for ports and protocols with a memory cue and chapter essentials.',view:'quick-reference'}
 ];
 const labels=features.map(feature=>feature.title);
 const openPreview=(feature)=>{setExpanded(feature);dialogRef.current.showModal();};
 React.useEffect(()=>{
  if(!expanded)return;
  const previous=document.body.style.overflow;
  document.body.style.overflow='hidden';
  return()=>{document.body.style.overflow=previous;};
 },[expanded]);
 const goTo=(index)=>{
  const node=track.current;
  if(!node)return;
  node.scrollTo({left:index*node.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 };
 React.useEffect(()=>{
  const node=track.current;
  const sync=()=>{activeRef.current=Math.max(0,Math.min(features.length-1,Math.round(node.scrollLeft/node.clientWidth)));setActive(activeRef.current);};
  const observer=new ResizeObserver(()=>node.scrollTo({left:activeRef.current*node.clientWidth,behavior:'instant'}));
  observer.observe(node);node.addEventListener('scroll',sync,{passive:true});
  return()=>{observer.disconnect();node.removeEventListener('scroll',sync);};
 },[]);
 return <div className="feature-carousel" role="region" aria-roledescription="carousel" aria-label="Study Buddy features">
  <div ref={track} className="feature-grid feature-slides" tabIndex={0} onKeyDown={event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();goTo(Math.max(0,Math.min(features.length-1,active+(event.key==='ArrowRight'?1:-1))));}}}>
{features.map((feature,index)=><article className="feature-card" key={feature.title} aria-label={`${index+1} of ${features.length}: ${feature.title}`}>
 <h3>{feature.title}</h3><p>{feature.description}</p>
 <button type="button" className="app-preview-button" onClick={()=>openPreview(feature)} aria-label={`Enlarge screenshot: ${feature.title}`}>
  <span className={`app-screenshot screenshot-${feature.view}`}><img src={`${import.meta.env.BASE_URL}images/${feature.image}`} alt={feature.alt} loading="lazy" /></span>
  <span className="enlarge-hint">Tap or click to enlarge</span>
 </button>
</article>)}
  </div><div className="feature-dots" aria-label="Choose a feature">{labels.map((label,index)=><button key={label} type="button" aria-label={`Show ${label}`} aria-current={index===active?'true':undefined} onClick={()=>goTo(index)}><span /></button>)}</div>
 <dialog ref={dialogRef} className="screenshot-dialog" aria-labelledby="screenshot-title" onClose={()=>setExpanded(null)} onClick={event=>{if(event.target===event.currentTarget)dialogRef.current.close();}}>
  {expanded&&<><div className="screenshot-dialog-header"><h3 id="screenshot-title">{expanded.title}</h3><button type="button" autoFocus onClick={()=>dialogRef.current.close()} aria-label="Close screenshot"><X size={24}/></button></div>
  <div className={`app-screenshot screenshot-${expanded.view}`}><img src={`${import.meta.env.BASE_URL}images/${expanded.image}`} alt={expanded.alt}/></div></>}
 </dialog>
 </div>;
}
function CertificationCards(){
 const modal=React.useRef(null);
 const [selected,setSelected]=React.useState(null);
 React.useEffect(()=>{
  if(!selected)return;
  const previous=document.body.style.overflow;
  document.body.style.overflow='hidden';
  return()=>{document.body.style.overflow=previous;};
 },[selected]);
 const open=(course)=>{setSelected(course);modal.current.showModal();};
 return <><div className="certification-grid">{courses.map(course=><button type="button" className="certification-card" key={course.name} aria-haspopup="dialog" onClick={()=>open(course)}>
 <span className="certification-logo"><img src={`${import.meta.env.BASE_URL}images/${course.badge}`} alt={`${course.name} badge`} loading="lazy"/></span>
 <h3>{course.name}</h3><span className="certification-label">{course.label}</span><span className="certification-more">Explore exam <ArrowRight size={15}/></span>
 </button>)}</div>
 <dialog ref={modal} className="certification-dialog" aria-labelledby="certification-title" onClose={()=>setSelected(null)} onClick={event=>{if(event.target===event.currentTarget)modal.current.close();}}>
 {selected&&<><div className="certification-dialog-top"><span>CHOOSE YOUR PATH</span><button autoFocus type="button" aria-label="Close exam information" onClick={()=>modal.current.close()}><X size={24}/></button></div>
 <h2 id="certification-title">{selected.name}</h2><p className="certification-dialog-label">{selected.label}</p>
 <h3>About the exam</h3><p>{selected.overview}</p><h3>What it covers</h3><ul>{selected.topics.map(topic=><li key={topic}>{topic}</li>)}</ul>
 <h3>Why it matters</h3><p>{selected.why}</p><a className="certification-source" href={selected.url} target="_blank" rel="noopener noreferrer">View official certification details <ArrowRight size={16}/></a>
 </>}
 </dialog></>;
}
const howSlides=[
 {img:'how-courses.jpg',step:'01',title:'Pick your certification',text:'Browse all five courses and add the ones that fit your goals.',alt:'Study Buddy Courses screen listing A+ and other certification paths with full course access'},
 {img:'how-learn.jpg',step:'02',title:'Learn one lesson at a time',text:'Work through each exam domain in bite-sized chapters.',alt:'Study Buddy A+ Lessons screen with Core 1 course modules and chapter progress'},
 {img:'how-practice.jpg',step:'02',title:'Practice your way',text:'Quick quizzes, domain drills, Smart Review, and timed simulators.',alt:'Study Buddy Practice screen with adaptive practice and the A+ full simulator'},
 {img:'how-resources.jpg',step:'02',title:'Review in minutes',text:'Flashcards, quick references, a glossary, and free study links.',alt:'Study Buddy Resources screen with flashcards, quick references, and course glossary'},
 {img:'how-progress.jpg',step:'03',title:'Track your growth',text:'See your score trend and mastery map, then choose what\u2019s next.',alt:'Study Buddy Progress screen with timed exam score trend and best score'}
];
function HowCarousel(){
 const [i,setI]=React.useState(0);const n=howSlides.length;const start=React.useRef(null);
 const go=d=>setI(v=>(v+d+n)%n);
 const onKey=e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}};
 const down=e=>{start.current=e.clientX};const up=e=>{if(start.current==null)return;const dx=e.clientX-start.current;start.current=null;if(Math.abs(dx)>40)go(dx<0?1:-1)};
 const cur=howSlides[i];
 return <div className="hc" role="region" aria-roledescription="carousel" aria-label="Study Buddy app screens" tabIndex={0} onKeyDown={onKey}>
  <div className="hc-stage" onPointerDown={down} onPointerUp={up} onPointerCancel={()=>{start.current=null}}>
   {howSlides.map((sl,k)=>{let o=(k-i+n)%n;if(o>n/2)o-=n;const a=Math.abs(o);
    return <button type="button" key={sl.img} className={'hc-phone'+(o===0?' is-active':'')} style={{transform:`translateX(calc(-50% + ${o*62}%)) scale(${1-a*.14}) rotate(${o*4}deg)`,zIndex:10-a,opacity:a>1?0:a===0?1:.55,visibility:a>1?'hidden':'visible'}} aria-hidden={o!==0} tabIndex={o===0?-1:-1} onClick={()=>o!==0&&setI(k)}>
     <span className="hc-island"/><span className="hc-screen"><img src={`${import.meta.env.BASE_URL}images/${sl.img}`} alt={o===0?sl.alt:''} loading="lazy" draggable="false"/></span></button>})}
  </div>
  <div className="hc-caption" aria-live="polite"><span className="hc-step">STEP {cur.step}</span><h3>{cur.title}</h3><p>{cur.text}</p></div>
  <div className="hc-controls"><button type="button" className="hc-arrow" onClick={()=>go(-1)} aria-label="Previous screen"><ChevronLeft size={20}/></button>
   <div className="hc-dots">{howSlides.map((sl,k)=><button type="button" key={sl.img} className={k===i?'active':''} onClick={()=>setI(k)} aria-label={`Show screen ${k+1} of ${n}: ${sl.title}`} aria-current={k===i?'true':undefined}/>)}</div>
   <button type="button" className="hc-arrow" onClick={()=>go(1)} aria-label="Next screen"><ChevronRight size={20}/></button></div>
 </div>}
function App(){const [menu,setMenu]=React.useState(false);return <div id="top"><header className="header"><div className="container nav"><Logo/><nav className={menu?'nav-links open':'nav-links'}><a onClick={()=>setMenu(false)} href="#features">Features</a><a onClick={()=>setMenu(false)} href="#courses">Courses</a><a onClick={()=>setMenu(false)} href="#how">How it works</a><a onClick={()=>setMenu(false)} href="#early-access" className="nav-cta">Get updates <ArrowRight size={15}/></a></nav><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div></header><main><section className="hero"><div className="hero-glow"/><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> YOUR STUDY JOURNEY, SIMPLIFIED</div><h1>Big goals.<br/>Better study habits.<br/><span className="gradient-text">Meet your Study Buddy.</span></h1><p className="hero-desc">Your personal space to learn, practice, and build confidence for your next IT certification. One lesson, one quiz, one win at a time.</p><div className="hero-actions"><a className="btn primary" href="#early-access">Get launch updates <ArrowRight size={18}/></a><a className="btn secondary" href="#how">See how it works <ChevronRight size={18}/></a></div><div className="hero-note"><span className="avatar-stack"><i>📘</i><i>⚡</i><i>🎯</i></span><span>Made for curious minds and future IT pros.</span></div></div><Phones/></div></section><section id="features" className="section features-section"><div className="container"><div className="section-intro"><span className="section-kicker">EVERYTHING YOU NEED</span><h2>Less stress. <span className="gradient-text">More progress.</span></h2><p>Powerful study tools, without the overwhelm. Stay focused on what matters most: learning.</p></div><FeatureCarousel/></div></section><section id="courses" className="section courses-section"><div className="container"><div className="section-intro"><span className="section-kicker">CHOOSE YOUR PATH</span><h2>Your next certification <span className="gradient-text">starts here.</span></h2><p>Five study paths for popular IT certifications. Try a free preview of any course, then unlock only the ones you need with a one-time purchase.</p></div><CertificationCards/><p className="course-disclaimer">Course availability and content may evolve as Study Buddy prepares for launch.</p></div></section><section id="how" className="section how-section"><div className="container how-grid"><div className="how-left"><span className="section-kicker">SIMPLE BY DESIGN</span><HowCarousel/></div><div className="how-right"><h2>A better way to <span className="gradient-text">show up for yourself.</span></h2><p>Whether you have five minutes or a full study session, Study Buddy helps you make the most of it.</p><div className="steps"><div><span>01</span><div><h3>Pick your certification</h3><p>Choose a course that fits your goals.</p></div></div><div><span>02</span><div><h3>Learn and practice</h3><p>Read lessons, take quizzes, try daily challenges, and rehearse with timed exams.</p></div></div><div><span>03</span><div><h3>Track your growth</h3><p>Use your mastery map and score trend to decide what to study next.</p></div></div></div><a href="#early-access" className="text-link">Stay in the loop <ArrowRight size={17}/></a></div></div></section><section className="cta-section" id="early-access"><div className="container"><div className="cta-box"><span className="section-kicker">COMING TO IPHONE</span><h2>Your future is worth<br/><span>studying for.</span></h2><p>Study Buddy is preparing for its iPhone debut. Be ready to start your next learning chapter.</p><MailerLiteForm/><small className="form-note">Sign up to receive Study Buddy launch and course updates. Unsubscribe at any time.</small></div></div></section></main><footer><div className="container footer-inner"><Logo/><span>Built for the journey, not just the exam.</span><nav className="footer-links" aria-label="Legal and support"><a href={`${import.meta.env.BASE_URL}support.html`}>Support</a><a href={`${import.meta.env.BASE_URL}privacy.html`}>Privacy Policy</a></nav><span>© {new Date().getFullYear()} Study Buddy</span></div></footer><a className="to-top" href="#top" aria-label="Return to top" title="Return to top"><ArrowUp size={22}/></a></div>};
createRoot(document.getElementById('root')).render(<App/>);
