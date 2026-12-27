
"use client";
import {useState} from 'react';import {BookButton} from './Layout';import {FaCheck,FaPhone} from 'react-icons/fa';import {GiSteeringWheel} from 'react-icons/gi';
const data={
 'Auto Lessons':[
  {img:'/images/google/happy-student-1.webp',dur:'60 Minutes',name:'Auto Lesson',price:'A$75',note:'One hour driving lesson — A$75.00',tag:'',pts:['Smooth acceleration & braking','Steering, parking & observation','90 & 120 minute options available','Pickup in Melbourne CBD area']},
  {img:'/images/google/happy-student-2.webp',dur:'5 x 60 Minutes',name:'Auto Lesson Pack',price:'A$340',note:'5 one hour driving lessons — A$340.00',tag:'Most Popular',pts:['Build skills lesson by lesson','Same patient instructor','Flexible appointment times','Great for beginners']},
  {img:'/images/google/happy-student-3.webp',dur:'10 x 60 Minutes',name:'Auto Lesson Pack',price:'A$650',note:'10 one hour driving lessons — A$650.00',tag:'Best Value',pts:['Biggest savings per lesson','Full test preparation','Confidence in real traffic','Pay as you go available']}],
 'Log Book':[
  {img:'/images/google/lesson-student-1.webp',dur:'Log Book',name:'Hours That Count',price:'3 hrs',note:'logged per lesson*',tag:'',pts:['Professional instruction','Structured lesson plan','Skills signed off properly','Ask us how logging works']},
  {img:'/images/google/lesson-student-2.webp',dur:'5 Lessons',name:'Log Book Pack',price:'A$340',note:'5 one hour driving lessons — A$340.00',tag:'Most Popular',pts:['Steady weekly progress','Parking & manoeuvres','Road awareness coaching','Flexible scheduling']},
  {img:'/images/google/lesson-student-3.webp',dur:'10 Lessons',name:'Log Book Pack',price:'A$650',note:'10 one hour driving lessons — A$650.00',tag:'Best Value',pts:['Maximum log book progress','Test-ready skills','Mock test practice','Confidence guaranteed approach']}],
 'Manual Lessons':[
  {img:'/images/google/instructor-student-1.webp',dur:'60 Minutes',name:'Manual Lesson',price:'A$75',note:'One hour driving lesson — A$75.00',tag:'',pts:['Clutch control made simple','Smooth gear changes','Hill starts & parking','Patient step-by-step coaching']},
  {img:'/images/google/instructor-student-2.webp',dur:'5 x 60 Minutes',name:'Manual Lesson Pack',price:'A$340',note:'5 one hour driving lessons — A$340.00',tag:'Most Popular',pts:['Master the clutch fast','City & freeway driving','Same instructor each time','Flexible appointments']},
  {img:'/images/google/instructor-student-3.webp',dur:'10 x 60 Minutes',name:'Manual Lesson Pack',price:'A$650',note:'10 one hour driving lessons — A$650.00',tag:'Best Value',pts:['Full manual confidence','Test preparation included','Real traffic experience','Best per-lesson rate']}],
 'Test Day':[
  {img:'/images/google/student-licence-1.webp',dur:'Test Car + 60 Min',name:'Pre-Test Lesson',price:'A$75',note:'One hour driving lesson — A$75.00',tag:'',pts:['60 minute refresher lesson','Use our car for your test','Pickup & drop-off options','Calm, supportive coaching']},
  {img:'/images/google/student-licence-2.webp',dur:'Test Car + 90 Min',name:'Pre-Test Lesson',price:'A$230',note:'Test plus one hour driving lesson — A$230.00',tag:'Most Popular',pts:['Extra practice before test','Same car you practise in','Final skills check','Arrive relaxed & ready']},
  {img:'/images/google/student-pass-1.webp',dur:'Mock Test',name:'60 Minutes',price:'A$75',note:'One hour driving lesson — A$75.00',tag:'',pts:['Real test conditions','Honest feedback after','Fix weak spots early','Know exactly where you stand']}]};
export default function Deals(){const tabs=Object.keys(data);const[tab,setTab]=useState(tabs[0]);
 const label=t=>t==='Log Book'?'LOG BOOK DEAL':t.toUpperCase();
 return <><div className="tabs">{tabs.map(t=><button key={t} className={'tab'+(t===tab?' on':'')} onClick={()=>setTab(t)}>{t===tab&&<span className="tab-wheel"><GiSteeringWheel/></span>}{label(t)}</button>)}</div>
 <div className="deals" key={tab}>{data[tab].map((d,i)=><div className={'deal'+(i===1?' hot':'')} key={d.dur+d.name}>
  <div className="deal-top" style={{backgroundImage:`linear-gradient(rgba(18,20,26,.78),rgba(18,20,26,.82)),url(${d.img})`}}><div className="price">{d.price}</div><div className="deal-dur">{d.dur}</div><div className="deal-name">({d.name})</div></div>
  <div className="deal-body">{d.tag&&<p className="most-popular">{d.tag.toUpperCase()}</p>}
  <p className="deal-note">{d.note==='for pricing'?d.note:d.note}</p>
  <ul>{d.pts.map(pt=><li key={pt}>{pt}</li>)}</ul>
  <p className="deal-check"><BookButton cls="deal-check-link">Check here</BookButton> to make sure we service your area.</p>
  <a className="btn buy-now" href={`https://wa.me/61450930285?text=${encodeURIComponent(`Hi Good Driving School, I would like to buy: ${d.dur} ${d.name} (${d.price}).`)}`} target="_blank" rel="noreferrer">BUY NOW</a></div></div>)}</div>
 <p className="area-note"><span className="text-sm text-neutral-500">*Log book logging as per Victorian rules. Call <a href="tel:+61450930285" className="font-extrabold text-brand-red">+61 450 930 285</a> to book.</span></p></>}
