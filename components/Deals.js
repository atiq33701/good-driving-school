
"use client";
import {useState} from 'react';import {BookButton} from './Layout';import {FaCheck,FaPhone} from 'react-icons/fa';import {GiSteeringWheel} from 'react-icons/gi';
const data={
 'Auto Lessons':[
  {dur:'60 Minutes',name:'Auto Lesson',price:'Call',note:'for pricing',tag:'',pts:['Smooth acceleration & braking','Steering, parking & observation','90 & 120 minute options available','Pickup in Melbourne CBD area']},
  {dur:'5 x 60 Minutes',name:'Auto Lesson Pack',price:'Save',note:'with a pack',tag:'Most Popular',pts:['Build skills lesson by lesson','Same patient instructor','Flexible appointment times','Great for beginners']},
  {dur:'10 x 60 Minutes',name:'Auto Lesson Pack',price:'Best',note:'value pack',tag:'Best Value',pts:['Biggest savings per lesson','Full test preparation','Confidence in real traffic','Pay as you go available']}],
 'Log Book':[
  {dur:'Log Book',name:'Hours That Count',price:'3 hrs',note:'logged per lesson*',tag:'',pts:['Professional instruction','Structured lesson plan','Skills signed off properly','Ask us how logging works']},
  {dur:'5 Lessons',name:'Log Book Pack',price:'Save',note:'with a pack',tag:'Most Popular',pts:['Steady weekly progress','Parking & manoeuvres','Road awareness coaching','Flexible scheduling']},
  {dur:'10 Lessons',name:'Log Book Pack',price:'Best',note:'value pack',tag:'Best Value',pts:['Maximum log book progress','Test-ready skills','Mock test practice','Confidence guaranteed approach']}],
 'Manual Lessons':[
  {dur:'60 Minutes',name:'Manual Lesson',price:'Call',note:'for pricing',tag:'',pts:['Clutch control made simple','Smooth gear changes','Hill starts & parking','Patient step-by-step coaching']},
  {dur:'5 x 60 Minutes',name:'Manual Lesson Pack',price:'Save',note:'with a pack',tag:'Most Popular',pts:['Master the clutch fast','City & freeway driving','Same instructor each time','Flexible appointments']},
  {dur:'10 x 60 Minutes',name:'Manual Lesson Pack',price:'Best',note:'value pack',tag:'Best Value',pts:['Full manual confidence','Test preparation included','Real traffic experience','Best per-lesson rate']}],
 'Test Day':[
  {dur:'Test Car + 60 Min',name:'Pre-Test Lesson',price:'Call',note:'for pricing',tag:'',pts:['60 minute refresher lesson','Use our car for your test','Pickup & drop-off options','Calm, supportive coaching']},
  {dur:'Test Car + 90 Min',name:'Pre-Test Lesson',price:'Popular',note:'test day pack',tag:'Most Popular',pts:['Extra practice before test','Same car you practise in','Final skills check','Arrive relaxed & ready']},
  {dur:'Mock Test',name:'60 Minutes',price:'Call',note:'for pricing',tag:'',pts:['Real test conditions','Honest feedback after','Fix weak spots early','Know exactly where you stand']}]};
export default function Deals(){const tabs=Object.keys(data);const[tab,setTab]=useState(tabs[0]);
 const label=t=>t==='Log Book'?'LOG BOOK DEAL':t.toUpperCase();
 return <><div className="tabs">{tabs.map(t=><button key={t} className={'tab'+(t===tab?' on':'')} onClick={()=>setTab(t)}>{t===tab&&<span className="tab-wheel"><GiSteeringWheel/></span>}{label(t)}</button>)}</div>
 <div className="deals" key={tab}>{data[tab].map((d,i)=><div className={'deal'+(i===1?' hot':'')} key={d.dur+d.name}>
  <div className="deal-top"><div className="price">{d.price}</div><div className="deal-dur">{d.dur}</div><div className="deal-name">({d.name})</div></div>
  <div className="deal-body">{d.tag&&<p className="most-popular">{d.tag.toUpperCase()}</p>}
  <p className="deal-note">{d.note==='for pricing'?'Call us for current pricing and availability.':d.note}</p>
  <ul>{d.pts.map(pt=><li key={pt}>{pt}</li>)}</ul>
  <p className="deal-check"><BookButton cls="deal-check-link">Check here</BookButton> to make sure we service your area.</p>
  <BookButton cls="btn buy-now">BUY NOW</BookButton></div></div>)}</div>
 <p className="area-note"><span style={{color:'#777',fontSize:14}}>*Log book logging as per Victorian rules. Call <a href="tel:+61413777677" style={{color:'#e30613',fontWeight:800}}>+61 413 777 677</a> for current pricing.</span></p></>}
