import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles } from 'lucide-react';

const gallery = [
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/248bfc5d-56db-4239-9b8b-55d078c89c70.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/42da50f7-535b-49bc-a72a-0138b2f15755.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7ada20e6-bbc6-453e-b6a4-680482f45f83.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3bf83841-dc08-4ce8-8854-b34e6bbe7dd9.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f5d2e3bf-2320-43f8-94ec-8b451f0537d8.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2a92fa81-1507-4698-b82e-641a8e1ebd54.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/12228a3b-6b4d-4054-87b2-0b7b2e21a464.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/55e16004-e636-4340-8194-9719ea9f0033.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/1185e3d2-9101-42b5-bee0-54c53c1e2c66.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7e8cae29-2041-43ae-ae70-4aa1ca292eba.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/18674b94-060b-4a3b-9fd4-5d25a0951ace.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ef3346bf-f2a4-4657-8941-0b7dbf781c0e.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f43de64a-7d88-4b0b-b9cb-d93ae4378f7d.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/02e9b7cc-3194-4206-b4d5-6280cce7170f.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/8dd2ab4a-166c-4c64-a6c4-57ef2c9618e3.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0fcce704-0219-4d80-876f-fe1effbef7b5.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/78f09194-6f98-4b51-8bf2-555b3d613e5a.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ec416072-5508-4057-81b3-db72b42c510c.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c95010ee-ded7-45ac-82ca-b76f4e742dd7.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c77626df-fc94-46d4-a032-069923d39ef0.webp",
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5f31a038-b188-4d05-81e9-1427fc36609b.webp",
];
const services = [
  ['01', 'Backend Development', 'Building reliable APIs and backend systems with Python, Flask, Django and clean, maintainable architecture.'],
  ['02', 'Web Development', 'Creating responsive, accessible websites that balance thoughtful design with practical functionality.'],
  ['03', 'AI & ML Projects', 'Exploring machine learning workflows and integrating useful AI capabilities into real-world applications.'],
  ['04', 'Automation', 'Reducing repetitive work with Python scripts, integrations and workflow automation.'],
  ['05', 'UI Engineering', 'Turning visual concepts into polished interfaces with React, TypeScript and modern CSS.'],
];
const projects = [
  { n:'01', type:'WEB DEVELOPMENT', title:'The Crafted Pixel', desc:'A creative digital studio presence for web design, development and automation.', tags:['React','Web Design','Deployment'], url:'https://github.com/Rudra0075-ms/TheCraftedPixel', images:[gallery[1],gallery[5],gallery[8]] },
  { n:'02', type:'BACKEND DEVELOPMENT', title:'Student Management System', desc:'A Django-based application for managing student records and academic workflows.', tags:['Python','Django','Database'], url:'https://github.com/Rudra0075-ms/Student_Management_System', images:[gallery[10],gallery[12],gallery[14]] },
  { n:'03', type:'PERSONAL PORTFOLIO', title:'Developer Portfolio', desc:'A responsive portfolio showcasing my development journey, selected work and skills.', tags:['React','TypeScript','Motion'], url:'https://github.com/Rudra0075-ms/portfolio', images:[gallery[16],gallery[18],gallery[20]] },
];
const fade = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0,transition:{duration:.75,ease:[.25,.1,.25,1] as const}} };

function ContactButton(){return <a className="contact-btn" href="mailto:sahoorudramadhab2007@gmail.com">Contact me <ArrowUpRight size={17}/></a>}
function Fade({children, delay=0, className=''}:{children:React.ReactNode;delay?:number;className?:string}){return <motion.div className={className} variants={fade} initial="hidden" whileInView="show" viewport={{once:true,margin:'-40px'}} transition={{delay}}>{children}</motion.div>}
function Marquee(){const ref=useRef<HTMLElement>(null);const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});const x1=useTransform(scrollYProgress,[0,1],['-12%','8%']);const x2=useTransform(scrollYProgress,[0,1],['8%','-12%']);return <section ref={ref} className="marquee-section"><motion.div style={{x:x1}} className="marquee-track">{[...gallery.slice(0,11),...gallery.slice(0,11)].map((src,i)=><img key={i} src={src} loading="lazy" alt="Creative 3D visual" />)}</motion.div><motion.div style={{x:x2}} className="marquee-track second">{[...gallery.slice(11),...gallery.slice(11)].map((src,i)=><img key={i} src={src} loading="lazy" alt="Creative 3D visual" />)}</motion.div></section>}
function ProjectCard({project,index}:{project:typeof projects[number];index:number}){const ref=useRef<HTMLDivElement>(null);const {scrollYProgress}=useScroll({target:ref,offset:['start end','start start']});const scale=useTransform(scrollYProgress,[0,1],[1,1-(projects.length-1-index)*.035]);return <div ref={ref} className="project-wrap"><motion.article style={{scale,top:96+index*22}} className="project-card"><div className="project-top"><span className="project-number">{project.n}</span><div className="project-meta"><span>{project.type}</span><h3>{project.title}</h3><p>{project.desc}</p><div className="tag-row">{project.tags.map(t=><span key={t}>{t}</span>)}</div></div><a className="live-btn" href={project.url} target="_blank" rel="noreferrer">View project <ArrowUpRight size={16}/></a></div><div className="project-gallery"><div><img src={project.images[0]} alt={project.title+' preview one'} loading="lazy"/><img src={project.images[1]} alt={project.title+' preview two'} loading="lazy"/></div><img src={project.images[2]} alt={project.title+' preview'} loading="lazy"/></div></motion.article></div>}
export default function App(){
 const [menuOpen,setMenuOpen]=useState(false);
 const nav=[['About','#about'],['Services','#services'],['Projects','#projects'],['Contact','#contact']];
 return <div className="site-shell">
  <section id="home" className="hero">
   <header className="nav"><a className="brand" href="#home">RMS<span>®</span></a><nav className={menuOpen?'nav-links open':'nav-links'}>{nav.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav><button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button></header>
   <div className="hero-title-wrap"><motion.h1 className="hero-heading" initial={{opacity:0,y:45}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.15}}>Hi, I'm Madhab</motion.h1></div>
   <motion.div className="hero-art" initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:1,delay:.55}}><div className="orb orb-one"/><div className="orb orb-two"/><img src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png" alt="Abstract 3D creator artwork"/></motion.div>
   <div className="hero-bottom"><motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.35}}>Python backend developer<br/> & CSE AI/ML student<br/>building useful digital things.</motion.p><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.5}}><ContactButton/></motion.div></div>
   <div className="hero-index">BASED IN INDIA · OPEN TO OPPORTUNITIES <span>SCROLL TO EXPLORE ↓</span></div>
  </section>
  <Marquee/>
  <section id="about" className="about-section"><img className="deco deco-moon" src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" alt="3D moon"/><img className="deco deco-left" src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" alt="3D decorative object"/><img className="deco deco-lego" src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" alt="3D block"/><img className="deco deco-right" src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" alt="3D abstract group"/>
   <Fade className="about-content"><span className="eyebrow"><Sparkles size={14}/> A LITTLE ABOUT ME</span><h2 className="hero-heading section-heading">About me</h2><p className="about-copy">I'm Madhab, a B.Tech CSE student specializing in AI & Machine Learning. I enjoy building backend applications, responsive websites and practical automation tools. I believe in learning by shipping real projects, improving through feedback, and turning complex ideas into simple experiences. Let's build something useful together.</p><ContactButton/></Fade>
  </section>
  <section id="services" className="services-section"><Fade><span className="eyebrow dark-eye">WHAT I CAN DO</span><h2 className="section-heading dark-heading">Services</h2></Fade><div className="service-list">{services.map(([n,name,desc],i)=><Fade key={n} delay={i*.08} className="service-item"><span className="service-no">{n}</span><div><h3>{name}</h3><p>{desc}</p></div><ArrowUpRight className="service-arrow"/></Fade>)}</div></section>
  <section id="projects" className="projects-section"><Fade><span className="eyebrow"><Code2 size={14}/> SELECTED WORK</span><h2 className="hero-heading section-heading">Projects</h2><p className="projects-intro">A few things I've designed, developed and learned from.</p></Fade><div className="project-stack">{projects.map((p,i)=><ProjectCard key={p.n} project={p} index={i}/>)}</div></section>
  <footer id="contact" className="contact-section"><div><span className="eyebrow">HAVE AN IDEA?</span><h2 className="hero-heading contact-heading">Let's make<br/>it happen.</h2><ContactButton/></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Rudra Madhab Sahoo</span><div className="socials"><a href="https://github.com/Rudra0075-ms" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/in/rudra-madhab-sahoo-rms007/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:sahoorudramadhab2007@gmail.com" aria-label="Email"><Mail/></a></div><a href="#home">BACK TO TOP ↑</a></div></footer>
 </div>
}
