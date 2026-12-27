import {ReviewStrip,Steps,VisitCard} from '../components/RichSections';

import Link from 'next/link';import Deals from '../components/Deals';import ProductPrices from '../components/ProductPrices';import {BookButton} from '../components/Layout';import ReviewsMarquee from '../components/ReviewsMarquee';import {Stars} from '../components/Icons';import {FaShieldAlt,FaChalkboardTeacher,FaBullseye,FaChartLine,FaPhone,FaWhatsapp,FaClock,FaMoon,FaTrophy,FaIdCard,FaCar,FaRoute,FaKey} from 'react-icons/fa';
export default function Home(){return <>
<section className="hero-full"><div className="hero-full-inner">
  <p className="hero-stars"><Stars/> <span>5.0 · 330 Google reviews · Melbourne</span></p>
  <h1><span className="red-hl">GET YOUR LOG BOOK HOURS</span><span className="hero-sub">STARTER PACK</span></h1>
  <p className="hero-huge"><span>10HRS</span><small>FOR</small><span>A$650.00</span></p>
  <BookButton cls="btn pill">BOOK ONLINE</BookButton>
  <p className="hero-call">or call <a href="tel:+61450930285"><FaPhone className="inline-icon"/> +61 450 930 285</a> · <a href="https://wa.me/61450930285" target="_blank" rel="noreferrer"><FaWhatsapp className="inline-icon"/> WhatsApp</a> · <FaClock className="inline-icon"/> Open 24 hours</p>
</div></section>
<p className="area-check">Make sure we have instructors in your area first. <BookButton cls="area-link">Click Here</BookButton> to check.</p>
<section className="section deals-section"><div className="wrap"><Deals/></div></section><ProductPrices/>
<p className="night-bar"><FaMoon className="inline-icon"/> Need night lessons? Extra charges may apply, call <a href="tel:+61450930285">0450930285</a></p>
<section className="section reviews-section"><div className="wrap">
<h2 className="reveal">What People Say About Us</h2>
<p className="sub reveal">Read what our Melbourne students have said about learning with Good Driving School. <span className="stars"><Stars/></span> 5.0 from 330 Google reviews.</p>
<ReviewsMarquee/>
<p style={{textAlign:'center',marginTop:30}}><Link className="btn" href="/testimonials">READ ALL REVIEWS</Link></p>
</div></section>
<section className="section"><div className="wrap">
<div className="about-grid">
<img className="reveal" src="/images/google/about-lesson.jpg" alt="Good Driving School instructor and student beside the lesson car in Melbourne"/>
<div className="reveal"><h2 className="left">Driving Training That Builds Real Confidence</h2>
<p>Good Driving School offers automatic driving lessons in Melbourne for beginners and experienced learners. Training covers smooth acceleration, braking, steering, parking, observation and navigating different traffic conditions.</p>
<p>Each practical session helps you understand vehicle handling and develop better awareness of your surroundings — focused practice, at your pace, from our base at 377 Russell Street, Melbourne, Victoria 3000.</p>
<p style={{display:'flex',gap:12,flexWrap:'wrap'}}><BookButton/><a className="btn ghost" href="https://wa.me/61450930285" target="_blank" rel="noreferrer"><FaWhatsapp className="inline-icon"/> WHATSAPP US</a></p></div>
</div>
<div className="feat4">
{[[FaShieldAlt,'Safety Measures','Calm, safety-first techniques in every lesson.'], [FaChalkboardTeacher,'Pro Driving Instructors','Learn with Kavi — patient, professional, clear.'], [FaBullseye,'Minimum Lessons','Only the lessons you actually need.'], [FaChartLine,'Maximum Results','Skills and confidence for test day.']].map(([Icon,t,p])=>
<div className="reveal" key={t}><div className="ic"><Icon/></div><h3>{t}</h3><p>{p}</p></div>)}
</div></div></section>
<section className="section grey"><div className="wrap">
<h2 className="reveal">Our Happy Students</h2><p className="sub reveal">Real students, real passes — right here in Melbourne.</p>
<div className="gallery">
{[['/images/google/student-licence-1.jpg','Licence in hand!',FaIdCard],['/images/google/student-licence-2.jpg','Passed with confidence',FaTrophy],['/images/google/student-licence-3.jpg','Another happy driver',FaCar],['/images/google/student-pass-1.jpg','Ready for the road',FaRoute]].map(([s,c,Icon])=>
<figure className="reveal" key={s}><img src={s} alt={c}/><figcaption><Icon className="inline-icon"/> {c}</figcaption></figure>)}
</div></div></section>
<section className="section get-ready"><div className="wrap">
<div className="get-ready-grid reveal"><div>
<h2 className="left">Get Ready For Your Driving Test</h2>
<p>Take your pick from professional automatic driving lessons in Melbourne, with manual and test-day options available on request. Whether you are a first-time learner or an international licence holder, patient and supportive instruction helps you master vehicle control, parking, observation and road awareness.</p>
<p className="get-ready-links"><span className="mock-link"><FaRoute className="inline-icon"/> Mock Road Test</span><span className="car-link"><FaCar className="inline-icon"/> Use Our Car</span></p>
<p>Flexible appointment times — open 24 hours, appointment required — friendly instruction and a 5.0-star record from 330 Google reviews. To book, call or WhatsApp <a href="tel:+61450930285" style={{color:'#e30613',fontWeight:800}}>+61 450 930 285</a>.</p>
</div><img src="/images/google/lesson-car.jpg" alt="Good Driving School lesson car in Melbourne"/></div>
<div className="faq narrow reveal">
{[['Where are you located?','377 Russell Street, Melbourne, Victoria 3000 — near RMIT University, Melbourne Central and State Library Victoria.'],
['What are your hours?','Open 24 hours, 7 days a week. Lessons are by appointment — call or WhatsApp +61 450 930 285.'],
['Do you offer online classes?','Yes, online classes are available alongside practical in-car sessions.']].map(([q,a])=>
<details key={q}><summary>{q}</summary><p>{a}</p></details>)}
</div></div></section>
<ReviewStrip/><Steps/><VisitCard/></>}