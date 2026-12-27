"use client";
import {useState} from 'react';import {BookButton} from './Layout';import {GiSteeringWheel} from 'react-icons/gi';
const data={
 'AUTO LESSONS':[
  {img:'/images/google/about-lesson.webp',price:'A$75',dur:'Single Lesson',name:'(3 Logbook Hours)',note:'Get your logbook hours in less time with professional lessons in Melbourne.',pts:['Full 60 minute lesson','90 & 120 minute options','Pickup & drop-off options']},
  {img:'/images/google/melbourne-student-1.webp',price:'A$650',dur:'10 Hours AUTO',name:'(Best Value Pack)',tag:'MOST POPULAR',note:'The best-value way to build real confidence with a patient instructor.',pts:['10 x 60 minute lessons','Same instructor each time','Full test preparation']},
  {img:'/images/google/melbourne-student-2.webp',price:'A$340',dur:'5 Hours AUTO',name:'(Starter Pack)',note:'Start small and assess your skill set. We help drivers of all skill levels.',pts:['5 x 60 minute lessons','Flexible appointment times','Great for beginners']}],
 'K2D':[
  {img:'/images/google/melbourne-student-3.webp',price:'Ask',dur:'Keys2Drive',name:'(Check Eligibility)',note:'Ask us about Keys2Drive and whether a free lesson is available for you.',pts:['Learner + supervisor session','Call to check eligibility','Melbourne CBD based']},
  {img:'/images/google/melbourne-student-4.webp',price:'Free*',dur:'First Lesson',name:'(If Eligible)',tag:'MOST POPULAR',note:'*Subject to program availability and eligibility. Call +61 450 930 285 to confirm.',pts:['60 minute structured lesson','Supervisor coaching tips','Logbook guidance']},
  {img:'/images/google/lesson-student-4.webp',price:'A$75',dur:'After K2D',name:'(Keep Progressing)',note:'Continue with regular automatic lessons and steady weekly progress.',pts:['Lesson packs available','Parking & manoeuvres','Mock test practice']}],
 'MANUAL LESSONS':[
  {img:'/images/google/instructor-student-4.webp',price:'A$75',dur:'Single Lesson',name:'(Manual)',note:'Clutch control, gear changes and hill starts made simple, step by step.',pts:['Full 60 minute lesson','Patient coaching','Pickup & drop-off options']},
  {img:'/images/google/student-licence-3.webp',price:'A$650',dur:'10 Hours MANUAL',name:'(Best Value Pack)',tag:'MOST POPULAR',note:'Master manual driving properly, from first stall to test-ready.',pts:['10 x 60 minute lessons','City & freeway driving','Full test preparation']},
  {img:'/images/google/lesson-car.webp',price:'A$340',dur:'5 Hours MANUAL',name:'(Starter Pack)',note:'Build clutch confidence fast with structured, calm instruction.',pts:['5 x 60 minute lessons','Same instructor each time','Flexible appointments']}],
 'SPECIALS':[
  {img:'/images/google/lessons-banner.webp',price:'A$650',dur:'10 one hour lessons',name:'(Auto or Manual)',note:'Our biggest per-lesson saving for learners who practise weekly.',pts:['Save on every lesson','Pay-as-you-go options','Test preparation included']},
  {img:'/images/google/locations-banner.webp',price:'A$340',dur:'5 one hour lessons',name:'(Auto or Manual)',tag:'MOST POPULAR',note:'A popular starter pack to assess skills and build confidence.',pts:['Save vs single lessons','Flexible scheduling','Same patient instructor']},
  {img:'/images/google/packages-banner.webp',price:'A$230',dur:'Test plus one hour',name:'(Driving Lesson)',note:'Test plus one hour driving lesson — A$230.00.',pts:['Pre-test lesson','Use our car for test','Book by phone or WhatsApp']} ]};
export default function LessonsDeals(){const tabs=Object.keys(data);const[tab,setTab]=useState(tabs[0]);
 return <div className="lessons-pricing"><div className="tabs lessons-tabs">{tabs.map(t=><button key={t} className={'tab'+(t===tab?' on':'')} onClick={()=>setTab(t)}>{t===tab&&<span className="tab-wheel"><GiSteeringWheel/></span>}{t}</button>)}</div>
 <div className="deals" key={tab}>{data[tab].map(d=><div className="deal" key={d.dur+d.name}>
  <div className="deal-top" style={{backgroundImage:`linear-gradient(rgba(18,20,26,.78),rgba(18,20,26,.82)),url(${d.img})`}}><div className="price">{d.price}</div><div className="deal-dur">{d.dur}</div><div className="deal-name">{d.name}</div></div>
  <div className="deal-body">{d.tag&&<p className="most-popular">{d.tag}</p>}
  <p className="deal-note">{d.note}</p>
  <ul>{d.pts.map(pt=><li key={pt}>{pt}</li>)}</ul>
  <p className="deal-check"><BookButton cls="deal-check-link">Check here</BookButton> to make sure we service your area.</p>
  <a className="btn buy-now" href={`https://wa.me/61450930285?text=${encodeURIComponent(`Hi Good Driving School, I would like to buy: ${d.dur} ${d.name} - ${d.price}.`)}`} target="_blank" rel="noreferrer">BUY NOW</a></div></div>)}</div>
 <p className="lessons-price-note">Call <a href="tel:+61450930285">+61 450 930 285</a> to book. Open 24 hours, appointment required.</p></div>}
