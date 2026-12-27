
"use client";
import Link from 'next/link';import {useState,useEffect} from 'react';import {usePathname} from 'next/navigation';import {Stars} from './Icons';import {FaPhone,FaWhatsapp,FaMapMarkerAlt,FaClock,FaCheck,FaArrowRight,FaBars,FaTimes,FaCalendarCheck,FaLaptop,FaWheelchair,FaGlobe,FaEnvelope,FaStar,FaChevronUp} from 'react-icons/fa';import {GiSteeringWheel} from 'react-icons/gi';
export const phone='+61 450 930 285';
const links=[['HOME','/'],['INSTRUCTORS','/instructors'],['LESSONS','/lessons'],['CAREERS','/careers'],['PACKAGES','/packages'],['TESTIMONIALS','/testimonials'],['LOCATIONS','/locations']];
export function BookButton({children='BOOK NOW',cls='btn'}){const[open,setOpen]=useState(false);const[sub,setSub]=useState('');
 return <><button className={cls} onClick={()=>setOpen(true)}>{children}</button>
 {open&&<div className="modal-bg" onClick={()=>setOpen(false)}><div className="modal" onClick={e=>e.stopPropagation()}>
 <button className="x" onClick={()=>setOpen(false)} aria-label="Close"><FaTimes/></button>
 <h3>Select Your Suburb</h3><p>Check we have instructors near you in Melbourne first.</p>
 <input placeholder="Enter your suburb e.g. Carlton" value={sub} onChange={e=>setSub(e.target.value)}/>
 <Link className="btn" style={{width:'100%'}} href={'/book-now'+(sub?'?suburb='+encodeURIComponent(sub):'')}>Continue Booking</Link>
 <p style={{marginTop:16}}>Can't find your suburb? <a href="tel:+61450930285" style={{color:'#e30613',fontWeight:800}}><FaPhone className="inline-icon"/> Call +61 450 930 285</a><br/>or <a href="https://wa.me/61450930285" target="_blank" rel="noreferrer" style={{color:'#1faa55',fontWeight:800}}><FaWhatsapp className="inline-icon"/> WhatsApp us</a></p>
 </div></div>}</>}
export default function Shell({children}){const[menu,setMenu]=useState(false);const path=usePathname();
 useEffect(()=>{document.documentElement.classList.add('js-reveal');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 const els=document.querySelectorAll('.reveal');els.forEach(el=>io.observe(el));const t=setTimeout(()=>els.forEach(el=>el.classList.add('in')),1600);return()=>{io.disconnect();clearTimeout(t)}},[path]);
 return <>
 <header className="site"><div className="nav">
  <Link href="/" className="logo" aria-label="Good Driving School Melbourne"><span className="logo-badge"><span className="logo-steer"><GiSteeringWheel/></span><span className="g">GOOD</span><span className="d">DRIVING SCHOOL</span></span></Link>
  <div className="head-right">
   <div className="head-top"><a href="tel:+61450930285"><FaPhone className="inline-icon"/> PHONE <b>0450930285</b></a><a className="wa-link" href="https://wa.me/61450930285" target="_blank" rel="noreferrer"><FaWhatsapp className="inline-icon"/> WHATSAPP</a><Link href="/book-now">LOGIN</Link></div>
   <div className="head-navrow">
    <button className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu"><FaBars/></button>
    <nav className={'links'+(menu?' open':'')}>{links.map(([t,h])=><Link key={h} href={h} className={path===h?'active':''} onClick={()=>setMenu(false)}>{t}</Link>)}</nav>
    <BookButton/>
   </div>
  </div>
 </div></header>
 <main>{children}</main>
 <div className="cta-band reveal"><h2>Ready To Start Driving?</h2><p>Book your automatic lesson in Melbourne today — appointment required, open 24 hours.</p>
 <p style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap'}}><BookButton cls="btn yellow"/><a className="btn ghost" href="tel:+61450930285"><FaPhone className="inline-icon"/> Call +61 450 930 285</a></p></div>
 <footer className="site-footer">
  <div className="footer-nav wrap">
   <nav>{[['HOME','/'],['INSTRUCTORS','/instructors'],['CAREERS','/careers'],['PACKAGES','/packages']].map(([x,h])=><Link key={h} href={h}>{x}</Link>)}</nav>
   <Link href="/" className="logo footer-logo" aria-label="Good Driving School Melbourne"><span className="logo-badge"><span className="logo-steer"><GiSteeringWheel/></span><span className="g">GOOD</span><span className="d">DRIVING SCHOOL</span></span></Link>
   <nav>{[['TESTIMONIALS','/testimonials'],['LOCATION','/locations'],['ENQUIRY','/contact'],['LESSONS','/lessons']].map(([x,h])=><Link key={h} href={h}>{x}</Link>)}</nav>
  </div>
  <div className="footer-divider"/>
  <div className="wrap footer-contact">
   <a className="footer-box-wrap" href="tel:+61450930285"><span className="footer-box"><FaPhone/></span><span className="footer-red">0450 930 285</span></a>
   <a className="footer-box-wrap" href="mailto:info@gooddrivingschool.com.au"><span className="footer-box"><FaEnvelope/></span><span className="footer-red">INFO@GOODDRIVINGSCHOOL.COM.AU</span></a>
   <Link className="footer-box-wrap" href="/testimonials"><span className="footer-box"><FaStar/></span><span className="footer-red">READ REVIEWS</span></Link>
  </div>
  <p className="footer-meta"><FaMapMarkerAlt className="inline-icon"/> 377 Russell Street, Melbourne, Victoria 3000 · <Stars/> 5.0 · 330 Google reviews · <FaClock className="inline-icon"/> Open 24 hours · <a href="https://wa.me/61450930285" target="_blank" rel="noreferrer"><FaWhatsapp className="inline-icon"/> WhatsApp +61 450 930 285</a></p>
  <div className="copy">All rights reserved Good Driving School, Melbourne</div>
 </footer>
 <button className="back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}><FaChevronUp/></button>
 <a className="wa-float" href="https://wa.me/61450930285" target="_blank" rel="noreferrer"><FaWhatsapp/> WhatsApp Us</a>
 </>}
export function PageHero({title,sub}){return <section className="pagehero"><h1>{title}</h1>{sub&&<p>{sub}</p>}</section>}
