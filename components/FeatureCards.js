"use client";
import {useState,useEffect} from 'react';
import {createPortal} from 'react-dom';
import {FaShieldAlt,FaChalkboardTeacher,FaBullseye,FaChartLine,FaPhone,FaWhatsapp,FaCheck,FaTimes} from 'react-icons/fa';
const features=[
 {icon:FaShieldAlt,title:'Safety Measures',short:'Calm, safety-first techniques in every lesson.',img:'/images/google/instructor-student-1.webp',alt:'Instructor guiding a student safely during a Melbourne driving lesson',points:['Calm, step-by-step coaching so you never feel rushed','Mirror checks, head checks and hazard awareness in real Melbourne traffic','Smooth braking, safe following distance and careful observation at intersections','Parking and manoeuvres practised in suitable places before busier roads'],detail:'Safety comes first in every Good Driving School lesson. Your instructor builds skills gradually — vehicle control, observation, speed management and hazard awareness — so confidence grows without taking shortcuts.'},
 {icon:FaChalkboardTeacher,title:'Pro Driving Instructors',short:'Learn with Kavi — patient, professional, clear.',img:'/images/google/instructor-kavi.webp',alt:'Good Driving School instructor with a student in Melbourne',points:['Patient, professional and clear instruction, praised in our Google reviews','Lessons paced for complete beginners through to test-ready drivers','Honest feedback after every lesson so you know what to practise next','Melbourne CBD and inner-suburb routes, including real test-style conditions'],detail:'Learn with experienced, patient instructors including Kavi and Hitesh. Students rate Good Driving School 5.0 from 333 Google reviews for calm teaching and clear explanations.'},
 {icon:FaBullseye,title:'Minimum Lessons',short:'Only the lessons you actually need.',img:'/images/google/lesson-student-2.webp',alt:'Student building driving skills lesson by lesson in Melbourne',points:['Start with one hour for A$75, or choose a pack only if it suits you','Focused practice on the skills you need most — no wasted lesson time','5 lessons A$340, 10 lessons A$650, 15 lessons A$945, 20 lessons A$1,200','Your instructor tells you honestly when you are ready for the test'],detail:'We focus each lesson on what will move you forward fastest, so you take only the lessons you actually need. Packages are available, but the goal is always test readiness, not selling extra hours.'},
 {icon:FaChartLine,title:'Maximum Results',short:'Skills and confidence for test day.',img:'/images/google/student-pass-1.webp',alt:'Happy Good Driving School student ready for the road',points:['Mock road test practice under real test conditions','Parking, observation and traffic skills polished before test day','Test plus one hour lesson package available for A$230','Flexible appointments — open 24 hours, booking required'],detail:'Structured lessons, mock tests and examiner-style feedback turn practice into results: real skills, real confidence and a calm plan for test day.'}];
export default function FeatureCards(){
 const [open,setOpen]=useState(null);
 const f=open===null?null:features[open];
 useEffect(()=>{
  if(!f) return;
  const onKey=e=>{if(e.key==='Escape')setOpen(null)};
  document.addEventListener('keydown',onKey);
  const prev=document.body.style.overflow;
  document.body.style.overflow='hidden';
  return ()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow=prev};
 },[f]);
 return <div>
  <div className="mx-auto mt-5 grid max-w-[1050px] grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-16 sm:gap-y-14">
   {features.map((x,i)=>{const Icon=x.icon;return (
    <button type="button" key={x.title} onClick={()=>setOpen(i)} aria-haspopup="dialog"
     className="group bg-transparent px-4 py-2 text-center font-[inherit] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow">
     <span className="relative mx-auto mb-6 flex h-[150px] w-[190px] max-w-full items-center justify-center bg-white shadow-[0_14px_34px_rgba(0,0,0,0.10)]">
      <span aria-hidden="true" className="absolute inset-[18px] bg-[#ffb400] [clip-path:polygon(0_0,100%_0,100%_100%,42%_100%,42%_88%,0_88%)]"/>
      <Icon className="relative text-[52px] text-white"/>
     </span>
     <h3 className="mb-1.5 text-2xl font-bold text-[#1c2b33] group-hover:text-brand-red">{x.title}</h3>
     <p className="leading-relaxed text-[#5b6472]">{x.short}</p>
     <span className="mt-3 inline-block text-sm font-extrabold uppercase tracking-wide text-brand-red">Tap to learn more</span>
    </button>)})}
  </div>
  {f&&createPortal(
   <div className="fixed inset-0 z-[120] flex items-end justify-center bg-black/65 p-3 [animation:fade_.25s_ease] sm:items-center sm:p-6"
        onClick={()=>setOpen(null)}>
    <div role="dialog" aria-modal="true" aria-label={f.title} onClick={e=>e.stopPropagation()}
         className="relative grid max-h-[92dvh] w-full max-w-4xl items-center gap-6 overflow-y-auto rounded-2xl border-2 border-[#ffb400] bg-white p-5 text-left shadow-2xl [animation:pop_.35s_ease_both] sm:p-7 md:grid-cols-[1fr_1.2fr]">
     <button type="button" onClick={()=>setOpen(null)} aria-label="Close"
      className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#23262d] text-white transition hover:bg-brand-red focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"><FaTimes/></button>
     <img loading="lazy" decoding="async" src={f.img} alt={f.alt} className="h-52 w-full rounded-xl object-cover sm:h-64 md:h-full md:min-h-[300px] md:max-h-[420px]"/>
     <div>
      <h3 className="mb-2.5 pr-10 text-[28px] font-bold leading-tight text-[#1c2b33]">{f.title}</h3>
      <p className="leading-relaxed text-[#5b6472]">{f.detail}</p>
      <ul className="my-4 space-y-2 font-semibold leading-relaxed text-[#333a45]">
       {f.points.map(pt=><li key={pt} className="flex gap-2"><FaCheck className="mt-1 shrink-0 text-brand-red"/><span>{pt}</span></li>)}
      </ul>
      <p className="flex flex-wrap gap-3">
       <a className="btn small" href="tel:+61450930285"><FaPhone className="shrink-0"/> 0450930285</a>
       <a className="btn small ghost" href="https://wa.me/61450930285" target="_blank" rel="noreferrer"><FaWhatsapp className="shrink-0"/> WhatsApp Us</a>
      </p>
     </div>
    </div>
   </div>,document.body)}
 </div>}
