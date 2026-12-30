import {ReviewStrip,InfoGrid,Faq,defaultFaq,PhotoGallery} from '../../components/RichSections';
import {BookButton} from '../../components/Layout';import LessonsDeals from '../../components/LessonsDeals';import ProductPrices from '../../components/ProductPrices';import {FaCheck,FaChevronRight,FaWhatsapp,FaPhone} from 'react-icons/fa';
const checks=[
 <>At Good Driving School we are <b>focused on quality</b> driving instruction.</>,
 <>We only select the <b>best instructors</b> to work with us; they are professional, patient, friendly and reliable.</>,
 <>We take pride in providing an <b>excellent service</b> to all our clients throughout Melbourne.</>,
 <>Our goal is to help you become a safe and competent driver and get you through your test successfully with the minimum number of lessons to <b>save you time and money</b>.</>,
 <>We have developed excellent strategies, techniques and teaching aids that enable our team to concisely deliver all the information you need to <b>become a confident driver</b>.</>];
export const metadata={title:'Automatic Driving Lessons in Melbourne | Good Driving School',description:'How automatic driving lessons work in Melbourne: lesson types, test-day preparation, pickup and booking. From $75/hour, open 24 hours.'};
export default function P(){return <section className="lessons-page"><div className="lessons-layout">
<aside className="lessons-crumb"><span>Lessons <FaChevronRight className="mr-1.5 inline-block align-[-0.125em]"/></span></aside>
<div className="lessons-main">
<div className="lessons-head"><h1>Automatic Driving Lessons in Melbourne</h1><BookButton cls="btn lessons-book">BOOK NOW</BookButton></div>
<h2 className="lessons-sub">Looking for a professional and experienced driving instructor in Melbourne? You've come to the right place!</h2>
<ul className="lessons-checks">{checks.map((c,i)=><li key={i}><FaCheck className="tick-icon"/><span>{c}</span></li>)}</ul>
<p className="lessons-rating">Rated <b>5.0</b> from <b>333 Google reviews</b> · 377 Russell Street, Melbourne, Victoria 3000 · Open 24 hours</p>
<h2 className="lessons-pricing-h">Pricing</h2>
<LessonsDeals/><ProductPrices/>
<div className="lessons-text reveal">
<h2>After Booking a Package</h2>
<ul className="lessons-bullets">
<li>Your lessons are confirmed by phone or WhatsApp, and booked at times that suit you.</li>
<li>Your package hours will appear in your booking. You can book online as it suits you.</li>
<li>Then you can book the remaining hours of your package at your convenience online.</li>
</ul>
<h2>Test Day Packages</h2>
<p>If you would like to use your instructor's car for your test, please make sure we're available. We would need a 2.5 hour window for the test package.</p>
<h3>How it works</h3>
<p>11:10am test, for example:</p>
<ul className="lessons-bullets">
<li>10:00am pickup from home.</li>
<li>60 minute lesson.</li>
<li>We get you checked in at the VicRoads test centre 10 minutes prior.</li>
<li>Out for the 30-35 minute test.</li>
<li>Debrief after with the examiner, 5 minutes.</li>
<li>Line up and hopefully get a licence.</li>
<li>Drop home or school.</li>
</ul>
<p>Because we are gone for roughly 2-2.5 hours, please make sure on our calendar that we are available. Remember to book ahead after booking your actual test with VicRoads.</p>
<p className="lessons-cta"><BookButton>BOOK NOW</BookButton><a className="btn ghost" href="https://wa.me/61450930285" target="_blank" rel="noreferrer"><FaWhatsapp className="shrink-0"/> WHATSAPP US</a><a className="btn ghost" href="tel:+61450930285"><FaPhone className="shrink-0"/> +61 450 930 285</a></p>
</div>
<img loading="lazy" decoding="async" className="lessons-banner reveal" src="/images/google/lessons-banner.webp" alt="Driving lesson with Good Driving School in Melbourne"/>
</div></div><PhotoGallery title="Our Students In Melbourne" sub="Automatic driving lessons for beginners and experienced learners." images={[['/images/google/lesson-student-1.webp','Adult driving lesson student in Melbourne'],['/images/google/lesson-student-2.webp','Driving lesson student in Melbourne CBD'],['/images/google/lesson-student-3.webp','Driving student in Carlton'],['/images/google/lesson-student-4.webp','Happy Good Driving School student']]}/><InfoGrid title='What You Will Learn' items={[['Vehicle Control','Smooth acceleration, braking and steering.'],['Parking','Parallel, reverse and angle parking made simple.'],['Observation','Mirrors, head checks and hazard awareness.'],['Test Skills','Mock tests and VicRoads test preparation.']]}/><ReviewStrip/><Faq items={defaultFaq.slice(0,4)}/></section>}
