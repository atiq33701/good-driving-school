import {ReviewStrip,Steps,VisitCard} from '../components/RichSections';
import {extraFaq} from '../components/faqData';
import {FaqSchema} from '../components/Schema';
const homeFaq=[['Where are you located?','377 Russell Street, Melbourne, Victoria 3000 — near RMIT University, Melbourne Central and State Library Victoria.'],['What are your hours?','Open 24 hours, 7 days a week. Lessons are by appointment — call or WhatsApp +61 450 930 285.'],['Do you offer online classes?','Yes, online classes are available alongside practical in-car sessions.'],...extraFaq];
import FeatureCards from '../components/FeatureCards';

import Link from 'next/link';import Deals from '../components/Deals';import ProductPrices from '../components/ProductPrices';import {BookButton} from '../components/Layout';import ReviewsMarquee from '../components/ReviewsMarquee';import {Stars} from '../components/Icons';import {FaShieldAlt,FaChalkboardTeacher,FaBullseye,FaChartLine,FaPhone,FaWhatsapp,FaClock,FaMoon,FaTrophy,FaIdCard,FaCar,FaRoute,FaKey} from 'react-icons/fa';
export const metadata={title:'Automatic Driving Lessons in Melbourne CBD | Good Driving School',description:'Automatic driving lessons in Melbourne CBD from $75/hour. Rated 5.0 from 333 Google reviews. Pickup across Melbourne, open 24 hours. Call +61 450 930 285.'};
export default function Home(){return <><FaqSchema items={homeFaq}/>
<section className="hero-full"><div className="hero-full-inner">
  <p className="hero-stars"><Stars/> <span>5.0 · 333 Google reviews · Melbourne</span></p>
  <h1>Automatic Driving Lessons in Melbourne CBD</h1><p className="hero-promo"><span className="red-hl">GET YOUR LOG BOOK HOURS</span><span className="hero-sub">STARTER PACK</span></p>
  <p className="hero-huge"><span>10HRS</span><small>FOR</small><span>A$650.00</span></p>
  <BookButton cls="btn pill">BOOK ONLINE</BookButton>
  <p className="hero-call">or call <a href="tel:+61450930285" className="inline-flex items-center gap-1.5"><FaPhone className="shrink-0"/> +61 450 930 285</a> · <a href="https://wa.me/61450930285" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5"><FaWhatsapp className="shrink-0"/> WhatsApp</a> · <FaClock className="mr-1.5 inline-block align-[-0.125em]"/> Open 24 hours</p>
</div></section>
<p className="area-check">Make sure we have instructors in your area first. <BookButton cls="area-link">Click Here</BookButton> to check.</p>
<section className="section deals-section"><div className="wrap"><Deals/></div></section><ProductPrices/>
<p className="night-bar"><FaMoon className="mr-1.5 inline-block align-[-0.125em]"/> Need night lessons? Extra charges may apply, call <a href="tel:+61450930285">0450930285</a></p>
<section className="section reviews-section"><div className="wrap">
<h2 className="reveal">What People Say About Us</h2>
<p className="sub reveal">Read what our Melbourne students have said about learning with Good Driving School. <span className="stars"><Stars/></span> 5.0 from 333 Google reviews.</p>
<ReviewsMarquee/>
<p className="mt-8 text-center"><Link className="btn" href="/testimonials">READ ALL REVIEWS</Link></p>
</div></section>
<section className="section"><div className="wrap">
<div className="about-grid">
<img loading="lazy" decoding="async" className="reveal" src="/images/google/about-lesson.webp" alt="Good Driving School instructor and student beside the lesson car in Melbourne"/>
<div className="reveal"><h2 className="left">Driving Training That Builds Real Confidence</h2>
<p>Good Driving School offers automatic driving lessons in Melbourne for beginners and experienced learners. Training covers smooth acceleration, braking, steering, parking, observation and navigating different traffic conditions.</p>
<p>Each practical session helps you understand vehicle handling and develop better awareness of your surroundings — focused practice, at your pace, from our base at 377 Russell Street, Melbourne, Victoria 3000.</p>
<p className="mt-4 flex flex-wrap gap-3"><BookButton/><a className="btn ghost" href="https://wa.me/61450930285" target="_blank" rel="noreferrer"><FaWhatsapp className="shrink-0"/> WHATSAPP US</a></p></div>
</div>
<FeatureCards/></div></section>
<section className="section grey"><div className="wrap">
<h2 className="reveal">Our Happy Students</h2><p className="sub reveal">Real students, real passes — right here in Melbourne.</p>
<div className="gallery">
{[['/images/google/student-licence-1.webp','Licence in hand!',FaIdCard],['/images/google/student-licence-2.webp','Passed with confidence',FaTrophy],['/images/google/student-licence-3.webp','Another happy driver',FaCar],['/images/google/student-pass-1.webp','Ready for the road',FaRoute]].map(([s,c,Icon])=>
<figure className="reveal" key={s}><img loading="lazy" decoding="async" src={s} alt={c}/><figcaption><Icon className="mr-1.5 inline-block align-[-0.125em]"/> {c}</figcaption></figure>)}
</div></div></section>
<section className="section get-ready"><div className="wrap">
<div className="get-ready-grid reveal"><div>
<h2 className="left">Get Ready For Your Driving Test</h2>
<p>Take your pick from professional automatic driving lessons in Melbourne, with test-day options available on request. Whether you are a first-time learner or an international licence holder, patient and supportive instruction helps you master vehicle control, parking, observation and road awareness.</p>
<p className="get-ready-links"><span className="mock-link"><FaRoute className="mr-1.5 inline-block align-[-0.125em]"/> Mock Road Test</span><span className="car-link"><FaCar className="mr-1.5 inline-block align-[-0.125em]"/> Use Our Car</span></p>
<p>Flexible appointment times — open 24 hours, appointment required — friendly instruction and a 5.0-star record from 333 Google reviews. To book, call or WhatsApp <a href="tel:+61450930285" className="font-extrabold text-brand-red">+61 450 930 285</a>.</p>
</div><img loading="lazy" decoding="async" src="/images/google/lesson-car.webp" alt="Good Driving School lesson car in Melbourne"/></div>
<div className="faq narrow reveal">
<h2 className="reveal">Frequently Asked Questions</h2>
{homeFaq.map(([q,a])=>
<details key={q}><summary>{q}</summary><p>{a}</p></details>)}
</div></div></section>
<VisitCard/></>}