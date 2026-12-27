'use client';
import {useState} from 'react';
import {FaStar,FaMapMarkerAlt} from 'react-icons/fa';
const Stars=()=><span className="flex gap-0.5 text-lg text-amber-500" aria-label="5 out of 5 stars"><FaStar/><FaStar/><FaStar/><FaStar/><FaStar/></span>;
const colors=['#1a73e8','#188038','#c5221f','#b06000','#7b1fa2','#00838f','#e8710a','#3949ab'];
const data=[["Sanjeev Kumar", "Great lessons with Hitesh \u2014 calm, clear and very patient. Felt ready for the test."], ["Vishie Nair", "Excellent instructor. Explained everything simply and built my confidence fast."], ["Jason Abeywickrema", "Passed my drive test thanks to the focused practice and honest feedback."], ["Samantha Yalcin", "Patient teaching, no pressure. Parking and observation finally clicked."], ["aishwarya B. charadva", "Very professional lessons in Melbourne traffic. Highly recommend."], ["Mohil Kotak", "Hitesh spots your mistakes early and fixes them calmly, step by step."], ["Chetana Jade", "Comfortable behind the wheel from the first lesson. Great experience."], ["Truc Nguyen", "Clear instructions and a calm car. Test day felt easy."], ["Hishaam Oozeer", "Best preparation I could ask for \u2014 mock practice really helped."], ["Gendy Moe", "Friendly, punctual and thorough. Every lesson had a clear goal."], ["Boyce Ma", "Went from nervous beginner to confident driver. Thank you!"], ["Wesley Ee", "Explains the why behind every manoeuvre, not just the how."], ["Ridhima Kaul", "Smooth, supportive lessons. Passed with confidence."], ["Ahmed Alkhaldi", "Great value \u2014 only the lessons I actually needed."], ["Nagesh Seethiah", "Patient with beginners and great at calming test nerves."], ["Sarah K", "Steering, braking and parking all improved lesson by lesson."], ["Harley Vu", "Professional and encouraging. I recommend Good Driving School."], ["George Edwards", "Focused pre-test lesson covered exactly what the examiner checks."], ["Sandeep Haridas", "Calm instructor, clear feedback, real Melbourne routes."], ["Elle Rithidee", "Learning automatic was easy with this teaching style."], ["Elisha Tuteja", "Best driving school I have ever come across. Thank you, Kavi \u2014 I passed my drive test today!"], ["Pranjal Saxena", "Very patient and professional. Explains everything clearly and makes you comfortable behind the wheel."], ["Yatharth Sharma", "Excellent experience. Patient, professional and clear \u2014 built my confidence behind the wheel."]];
const real=data.map(([name,short],i)=>({name,short,color:colors[i%colors.length],more:'A 5-star Google review for Good Driving School, 377 Russell Street, Melbourne. Instructors Hitesh and Kavi are praised for patience, clear explanations and test preparation.'}));
function Card({r}){const[open,setOpen]=useState(false);return (
<article className="rounded-xl border-2 border-neutral-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
 <div className="mb-3 flex items-center gap-3">
  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-white" style={{background:r.color}}>{r.name[0].toUpperCase()}</span>
  <h3 className="font-extrabold leading-tight">{r.name}</h3>
 </div>
 <Stars/>
 <p className="mt-3 leading-relaxed text-neutral-600">{r.short}{open&&<> {r.more}</>}</p>
 <button className="mt-3 font-extrabold text-brand-red hover:underline" onClick={()=>setOpen(!open)} aria-expanded={open}>{open?'Read less':'Read more'}</button>
</article>)}
export default function TestimonialCards(){return <>
<div className="mb-10 flex flex-wrap items-start justify-between gap-6">
 <div>
  <h1 className="font-condensed text-5xl font-extrabold uppercase leading-none sm:text-6xl">Testimonials</h1>
  <p className="mt-3 flex flex-wrap items-center gap-2"><Stars/> <b>5.0</b> <span className="text-neutral-600">330 reviews</span></p>
  <p className="mt-2 text-neutral-600"><FaMapMarkerAlt className="mr-1 inline text-brand-red"/>Good Driving School, 377 Russell Street, Melbourne, Victoria 3000. Open 24 hours</p>
 </div>
 <a className="btn" href="https://www.google.com/maps/search/?api=1&query=377+Russell+Street+Melbourne+VIC+3000" target="_blank" rel="noreferrer">LEAVE FEEDBACK</a>
</div>
<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{real.map(r=><Card key={r.name} r={r}/>)}</div>
<p className="mt-10 text-center text-lg">Learn with <b>Hitesh</b> and <b>Kavi</b> — call <a className="font-extrabold text-brand-red" href="tel:+61450930285">+61 450 930 285</a> or WhatsApp us any time.</p>
</>}