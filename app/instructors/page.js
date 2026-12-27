import {ReviewStrip,InfoGrid,Steps,Faq,defaultFaq,VisitCard,PhotoGallery} from '../../components/RichSections';

import {PageHero,BookButton} from '../../components/Layout';import {Stars} from '../../components/Icons';import {FaPhone} from 'react-icons/fa';
export default function P(){return <><PageHero title="Our Driving Instructors" sub="Patient, professional and rated 5.0 from 330 Google reviews"/>
<section className="section"><div className="wrap">
<div className="instructor-grid">
<div className="card reveal"><img src="/images/google/instructor-kavi.jpg" alt="Good Driving School lesson car with instructor and student"/><div className="body"><h3>Kavi</h3><p className="stars"><Stars/> 5.0</p>
<p style={{display:'flex',gap:10,flexWrap:'wrap'}}><BookButton cls="btn small">BOOK NOW</BookButton><a className="btn small ghost" href="#kavi">VIEW PROFILE</a></p></div></div>
<div className="card reveal"><img src="/images/9.jpg" alt="Hitesh teaching a driving lesson in Melbourne"/><div className="body"><h3>Hitesh</h3><p className="stars"><Stars/> 5.0</p><p>Praised in Google reviews for calm, clear teaching and getting students test-ready.</p><p style={{display:'flex',gap:10,flexWrap:'wrap'}}><BookButton cls="btn small">BOOK NOW</BookButton><a className="btn small ghost" href="#hitesh">VIEW PROFILE</a></p></div></div>
<div className="card reveal"><div className="body" style={{paddingTop:36}}><h3>Automatic Specialist</h3><p>Smooth acceleration, braking, steering, parking and observation — taught calmly, step by step, in Melbourne traffic.</p>
<p style={{display:'flex',gap:10,flexWrap:'wrap'}}><BookButton cls="btn small">BOOK NOW</BookButton><a className="btn small ghost" href="/lessons">VIEW LESSONS</a></p></div></div>
<div className="card reveal"><div className="body" style={{paddingTop:36}}><h3>Become An Instructor</h3><p>Qualified driving instructor looking for flexible hours with a 5.0-rated Melbourne school?</p>
<p style={{display:'flex',gap:10,flexWrap:'wrap'}}><a className="btn small" href="/careers">APPLY NOW</a><a className="btn small ghost" href="/careers">VIEW PROFILE</a></p></div></div>
</div>
<div id="kavi" className="reveal" style={{maxWidth:820,margin:'54px auto 0'}}>
<h2 className="left">Meet Kavi</h2>
<p>Students praise Kavi again and again for patience, clear explanations and helping them pass their drive test — sometimes in a single focused lesson. Lessons cover vehicle handling, parking, observation and confidence in real Melbourne traffic, for beginners and experienced learners alike.</p>
<p style={{display:'flex',gap:12,flexWrap:'wrap'}}><BookButton>BOOK WITH KAVI</BookButton><a className="btn ghost" href="tel:+61450930285"><FaPhone className="inline-icon"/> CALL +61 450 930 285</a></p>
</div></div>
<div id="hitesh" className="mx-auto mt-14 max-w-3xl"><h2 className="left">Meet Hitesh</h2><p>Students name Hitesh again and again in 5-star Google reviews: patient, professional, and brilliant at explaining Melbourne traffic, parking and observation in a way that sticks. Whether it is your first lesson or a final pre-test polish, Hitesh keeps the car calm and the feedback clear.</p><p className="mt-4 flex flex-wrap gap-3"><BookButton>BOOK WITH HITESH</BookButton><a className="btn ghost" href="https://wa.me/61450930285" target="_blank" rel="noreferrer">WHATSAPP</a></p></div>
</section><PhotoGallery title="Lessons With Our Students" sub="Real Good Driving School students learning in Melbourne." images={[['/images/google/instructor-student-1.jpg','Driving instructor with a student in Melbourne'],['/images/google/instructor-student-2.jpg','Student after a driving lesson in Melbourne'],['/images/google/instructor-student-3.jpg','Good Driving School student and instructor'],['/images/google/instructor-student-4.jpg','Happy driving student in Melbourne']]}/><InfoGrid title="Why Students Choose Us" items={[['Patient Teaching','Calm lessons at your pace, beginners welcome.'],['Test Focused','Mock tests and examiner-style feedback.'],['Melbourne Routes','Real CBD and inner-suburb traffic practice.'],['Open 24 Hours','Flexible appointment times, every day.']]}/><ReviewStrip/><Steps/><VisitCard/><Faq items={defaultFaq}/></>}
