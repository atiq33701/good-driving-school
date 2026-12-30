"use client";
import Link from 'next/link';
import {extraFaq} from './faqData';
export {extraFaq};
import {FaCheck,FaPhone,FaWhatsapp,FaMapMarkerAlt,FaClock,FaStar,FaCar,FaRoute,FaGraduationCap,FaShieldAlt} from 'react-icons/fa';
const reviews=[
 ['Elisha Tuteja','Best driving school I have ever come across. Thank you, Kavi! Thanks to you, I passed my drive test today — everything I needed in one focused lesson.'],
 ['Pranjal Saxena','Very patient and professional instructor who explains everything clearly and makes you feel comfortable behind the wheel.'],
 ['Yatharth Sharma','Excellent experience learning with Kavi. Patient, professional and clear — it helped build my confidence behind the wheel.']];
export function ReviewStrip(){return <section className="bg-neutral-100 py-14"><div className="mx-auto max-w-6xl px-5">
 <h2 className="text-center font-condensed text-4xl font-extrabold uppercase">Rated 5.0 From 333 Google Reviews</h2>
 <p className="mt-2 text-center text-neutral-600">Real words from Good Driving School students in Melbourne.</p>
 <div className="mt-8 grid gap-5 md:grid-cols-3">{reviews.map(([n,t])=><article key={n} className="rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
  <div className="flex gap-1 text-yellow-500">{[0,1,2,3,4].map(i=><FaStar key={i}/>)}</div>
  <p className="mt-3 leading-relaxed text-neutral-700">{t}</p><p className="mt-4 font-extrabold">{n}</p></article>)}</div>
 <p className="mt-8 text-center"><Link href="/testimonials" className="font-extrabold uppercase text-brand-red underline">Read all reviews</Link></p>
</div></section>}
export function PhotoGallery({title,sub,images}){return <section className="py-14 sm:py-[76px]"><div className="mx-auto max-w-[1240px] px-4 sm:px-5">
<h2 className="text-center font-condensed text-4xl font-extrabold uppercase leading-none sm:text-[52px]">{title}</h2>{sub&&<p className="mx-auto mb-10 mt-2 max-w-[680px] text-center text-[17px] leading-relaxed text-neutral-600">{sub}</p>}
<div className="grid grid-cols-1 gap-5 min-[521px]:grid-cols-2 lg:grid-cols-4">{images.map(([src,alt])=><figure className="group m-0 overflow-hidden rounded-xl" key={src}><img loading="lazy" decoding="async" src={src} alt={alt} loading="lazy" className="h-[300px] w-full object-cover transition duration-300 group-hover:scale-105 min-[521px]:h-60"/></figure>)}</div>
</div></section>}
const infoImgs=['/images/google/instructor-student-2.webp','/images/google/lesson-student-3.webp','/images/google/melbourne-student-2.webp','/images/google/happy-student-1.webp','/images/google/student-licence-2.webp','/images/google/about-lesson.webp'];
export function InfoGrid({title,items}){
 const imgFor=(item,i)=>item[2]||infoImgs[(i+title.length)%infoImgs.length];
 const cols=items.length>4?'sm:grid-cols-2 lg:grid-cols-3':'sm:grid-cols-2 lg:grid-cols-4';
 return <section className="py-14"><div className="mx-auto max-w-6xl px-5">
 <h2 className="text-center font-condensed text-4xl font-extrabold uppercase">{title}</h2>
 <div className={"mt-8 grid gap-5 "+cols}>{items.map((item,i)=>{const [h,t]=item;return (
  <div key={h} className="rounded-xl border-2 border-neutral-200 bg-cover bg-center p-6 transition hover:-translate-y-1 hover:border-brand-yellow hover:shadow-lg"
   style={{backgroundImage:`linear-gradient(rgba(255,255,255,.9),rgba(255,255,255,.94)),url(${imgFor(item,i)})`}}>
   <FaCheck className="text-2xl text-brand-red"/>
   <h3 className="mt-3 text-xl font-extrabold">{h}</h3>
   <p className="mt-2 leading-relaxed text-neutral-600">{t}</p>
  </div>)})}</div>
</div></section>}
export function Steps(){const s=[['1. Call or WhatsApp','Ring +61 450 930 285 or message us any time — open 24 hours, appointment required.'],['2. Pick your time','Choose a lesson time that suits school, work or your test date.'],['3. Learn with Kavi','Calm, clear automatic lessons: steering, braking, parking, observation and traffic.'],['4. Pass with confidence','Mock-test practice and test-day support until you hold your licence.']];
 return <section className="bg-brand-ink py-14 text-white"><div className="mx-auto max-w-6xl px-5">
 <h2 className="text-center font-condensed text-4xl font-extrabold uppercase">How Booking Works</h2>
 <div className="mt-8 grid gap-5 md:grid-cols-4">{s.map(([h,t])=><div key={h} className="rounded-xl bg-white/10 p-6"><h3 className="font-extrabold text-brand-yellow">{h}</h3><p className="mt-2 text-neutral-200">{t}</p></div>)}</div>
 <p className="mt-8 flex flex-wrap justify-center gap-4"><a href="tel:+61450930285" className="rounded bg-brand-red px-6 py-3 font-extrabold uppercase"><FaPhone className="mr-2 inline"/>Call now</a>
 <a href="https://wa.me/61450930285" target="_blank" rel="noreferrer" className="rounded bg-green-600 px-6 py-3 font-extrabold uppercase"><FaWhatsapp className="mr-2 inline"/>WhatsApp</a></p>
</div></section>}
export function Faq({items,limit}){const shown=limit?items.slice(0,limit):items;return <section className="py-14"><div className="mx-auto max-w-3xl px-5">
 <h2 className="text-center font-condensed text-4xl font-extrabold uppercase">Frequently Asked Questions</h2>
 <div className="mt-8 space-y-4">{shown.map(([q,a])=><details key={q} className="rounded-xl border-2 border-neutral-200 p-5 open:border-brand-yellow">
 <summary className="cursor-pointer font-extrabold">{q}</summary><p className="mt-2 leading-relaxed text-neutral-600">{a}</p></details>)}</div>
</div></section>}
export function VisitCard(){return <section className="bg-brand-yellow py-12"><div className="mx-auto grid max-w-6xl gap-6 px-5 text-center md:grid-cols-3">
 <div><FaMapMarkerAlt className="mx-auto text-3xl"/><p className="mt-2 font-extrabold">377 Russell Street</p><p>Melbourne VIC 3000, near RMIT &amp; Melbourne Central</p></div>
 <div><FaClock className="mx-auto text-3xl"/><p className="mt-2 font-extrabold">Open 24 Hours</p><p>Every day, appointment required</p></div>
 <div><FaCar className="mx-auto text-3xl"/><p className="mt-2 font-extrabold">Automatic Lessons</p><p>Beginners to test-ready, online classes available</p></div>
</div></section>}

export const defaultFaq=[
 ['Where are you located?','377 Russell Street, Melbourne, Victoria 3000 — near RMIT University, Melbourne Central and State Library Victoria.'],
 ['What lessons do you offer?','Automatic driving lessons for beginners and experienced learners: smooth acceleration, braking, steering, parking, observation and navigating Melbourne traffic.'],
 ['How do I book?','Call or WhatsApp +61 450 930 285, or use the Book Now timetable. We are open 24 hours and appointments are required.'],
 ['Do you help with the drive test?','Yes — focused pre-test lessons, mock tests and test-day packages with our instructor car. Students regularly pass after learning with Kavi.'],...extraFaq];
export {FaRoute,FaGraduationCap,FaShieldAlt};
