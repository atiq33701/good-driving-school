"use client";
import {useMemo,useRef,useState} from 'react';
import {FaSearch,FaChevronLeft,FaChevronRight,FaPhone,FaWhatsapp,FaCheckCircle} from 'react-icons/fa';

const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const fmt=d=>d.toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'short',year:'numeric'});
const key=(d,t)=>d.toISOString().slice(0,10)+' '+t;
function monday(d){const x=new Date(d);x.setHours(0,0,0,0);const n=(x.getDay()+6)%7;x.setDate(x.getDate()-n);return x}
function times(){const a=[];for(let m=360;m<=1080;m+=15){let h=Math.floor(m/60),mm=m%60,ap=h>=12?'PM':'AM',hh=h%12||12;a.push(`${hh}:${String(mm).padStart(2,'0')}${ap}`)}return a}
// deterministic availability: 6:00-6:45 block daily + scattered slots
function isAvail(dayIdx,timeIdx){
  if(timeIdx<4)return true;
  return ((dayIdx*7+timeIdx*3)%17===0)||((dayIdx+timeIdx)%23===0);
}
export default function BookingTimetable({suburb=''}){
  const [week,setWeek]=useState(()=>monday(new Date(2026,11,25)));
  const [calMonth,setCalMonth]=useState(()=>new Date(2026,11,1));
  const [selected,setSelected]=useState(null);
  const [flash,setFlash]=useState('');
   const [form,setForm]=useState({name:'',phone:'',suburb:suburb,lesson:'60 Minutes Auto Lesson'});
  const set=k=>e=>setForm({...form,[k]:e.target.value});
  const ready=selected&&form.name.trim()&&form.phone.trim();
  const gridRef=useRef(null);
  const T=useMemo(times,[]);
  const days=useMemo(()=>DAYS.map((_,i)=>{const d=new Date(week);d.setDate(d.getDate()+i);return d}),[week]);
  const moveWeek=n=>{const d=new Date(week);d.setDate(d.getDate()+7*n);setWeek(d);setCalMonth(new Date(d.getFullYear(),d.getMonth(),1))};
  const moveMonth=n=>setCalMonth(new Date(calMonth.getFullYear(),calMonth.getMonth()+n,1));
  const pick=(d,t)=>setSelected({date:d,time:t});
  const findNext=()=>{
    for(let di=0;di<7;di++)for(let ti=0;ti<T.length;ti++){
      if(isAvail(di,ti)){
        const t=ti<4?'6:00AM':T[ti];pick(days[di],t);
        const id='slot-'+di+'-'+(ti<4?0:ti);setFlash(id);
        setTimeout(()=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'center',inline:'center'})},50);
        setTimeout(()=>setFlash(''),2600);return;
      }
    }
  };
  // mini calendar
  const y=calMonth.getFullYear(),mo=calMonth.getMonth();
  const first=new Date(y,mo,1),startOffset=(first.getDay()+6)%7,daysIn=new Date(y,mo+1,0).getDate();
  const cells=[...Array(startOffset).fill(null),...Array.from({length:daysIn},(_,i)=>i+1)];
  while(cells.length%7)cells.push(null);
  const prevM=MONTHS[(mo+11)%12].slice(0,3),nextM=MONTHS[(mo+1)%12].slice(0,3);
  const waText=selected?encodeURIComponent(`Hi Good Driving School, I would like to book a lesson with Kavi on ${fmt(selected.date)} at ${selected.time} in Melbourne CBD.\nName: ${form.name}\nPhone: ${form.phone}\nSuburb: ${form.suburb||'-'}\nLesson: ${form.lesson}`):'';
  return <section className="book-wrap"><div className="wrap book-layout">
    <aside className="book-side">
      <img loading="lazy" decoding="async" src="/images/google/instructor-kavi.webp" alt="Kavi, Good Driving School instructor"/>
      <p className="book-name">Kavi<br/><span>Auto</span></p>
      <p className="book-area">Melbourne CBD<br/><a href="/locations">Change</a></p>
      <button className="btn find-next" onClick={findNext}>FIND NEXT AVAILABLE TIME</button>
      <div className="mini-cal">
        <div className="mini-head"><button onClick={()=>moveMonth(-1)} aria-label="Previous month">{prevM}</button><b>{MONTHS[mo]} {y}</b><button onClick={()=>moveMonth(1)} aria-label="Next month">{nextM}</button></div>
        <table><thead><tr>{['Mo','Tu','We','Th','Fr','Sa','Su'].map(d=><th key={d}>{d}</th>)}</tr></thead>
        <tbody>{Array.from({length:cells.length/7},(_,r)=><tr key={r}>{cells.slice(r*7,r*7+7).map((c,i)=>{
          if(!c)return <td key={i} className="empty"/>;
          const d=new Date(y,mo,c),inWeek=d>=days[0]&&d<=days[6];
          return <td key={i}><button className={inWeek?'in-week':''} onClick={()=>{setWeek(monday(d))}}>{c}</button></td>})}</tr>)}</tbody></table>
      </div>
      <p className="book-side-note"><FaPhone className="mr-1.5 inline-block align-[-0.125em]"/> <a href="tel:+61450930285">0450 930 285</a><br/>Open 24 hours · 5.0 rated · 333 reviews</p>
    </aside>
    <div className="min-w-0">
      <div className="tt-head"><span className="tt-search"><FaSearch/></span><span>Book Kavi <FaChevronRight className="mr-1.5 inline-block align-[-0.125em]"/></span><span className="tt-weeknav"><button onClick={()=>moveWeek(-1)} aria-label="Previous week"><FaChevronLeft/></button><button onClick={()=>moveWeek(1)} aria-label="Next week"><FaChevronRight/></button></span></div>
      <div className="tt-scroll" ref={gridRef}>
      <table className="tt">
        <thead><tr><th className="tt-time">Time<br/><small>AEDT</small></th>
        {days.map((d,i)=><th key={i} className={i<4?'tt-day past':'tt-day'}>{DAYS[i]}<br/>{d.getDate()} {MONTHS[d.getMonth()].slice(0,3)}</th>)}</tr></thead>
        <tbody>
        {T.map((t,ti)=><tr key={t}><th className="tt-time">{t}</th>
          {days.map((d,di)=>{
            if(ti>0&&ti<4)return null; // covered by rowspan block
            if(ti===0)return <td key={di} rowSpan={4} id={'slot-'+di+'-0'}
              className={'tt-avail tt-block'+(selected&&key(selected.date,selected.time)===key(d,'6:00AM')?' sel':'')+(flash==='slot-'+di+'-0'?' flash':'')}
              onClick={()=>pick(d,'6:00AM')} title="Available - click to select">
              <a href="tel:+61450930285" onClick={e=>e.stopPropagation()}>0450930285</a><br/>Book Online<br/>24/7</td>;
            const av=isAvail(di,ti),id='slot-'+di+'-'+ti;
            return av
              ? <td key={di} id={id} className={'tt-avail'+(selected&&key(selected.date,selected.time)===key(d,t)?' sel':'')+(flash===id?' flash':'')} onClick={()=>pick(d,t)} title="Available - click to select">Available</td>
              : <td key={di} className="tt-booked">Booked</td>;
          })}
        </tr>)}
        <tr><th className="tt-time"/><>{days.map((d,i)=><th key={i} className={i<4?'tt-day past':'tt-day'}>{DAYS[i]}<br/>{d.getDate()} {MONTHS[d.getMonth()].slice(0,3)}</th>)}</></tr>
        </tbody>
      </table></div>
      <div className="tt-foot"><button onClick={()=>moveWeek(-1)} aria-label="Previous week"><FaChevronLeft/></button>
        <span>Book Kavi in Melbourne CBD on {days[4].toLocaleDateString('en-AU')}</span>
        <button onClick={()=>moveWeek(1)} aria-label="Next week"><FaChevronRight/></button></div>
      <div className="book-confirm">
        {selected
          ? <p className="sel-line"><FaCheckCircle className="mr-1.5 inline-block align-[-0.125em]"/> Selected: <b>{fmt(selected.date)} at {selected.time}</b> with Kavi (Auto), Melbourne CBD</p>
          : <p className="sel-line">Click a blue available slot to select your lesson time.</p>}
     <form className="book-form" onSubmit={e=>e.preventDefault()}>
  <input placeholder="Full name" required value={form.name} onChange={set('name')}/><input placeholder="Phone" required value={form.phone} onChange={set('phone')}/>
  <input placeholder="Suburb" value={form.suburb} onChange={set('suburb')}/>
  <select value={form.lesson} onChange={set('lesson')}><option>60 Minutes Auto Lesson</option><option>90 Minutes Auto Lesson</option><option>120 Minutes Auto Lesson</option><option>5 x 60 Minutes Pack</option><option>10 x 60 Minutes Pack</option><option>Test Day Package</option><option>Mock Test</option></select>
  <a className={'btn'+(ready?'':' disabled')} href={ready?`https://wa.me/61450930285?text=${waText}`:'#'} target="_blank" rel="noreferrer"><FaWhatsapp className="shrink-0"/> CONFIRM ON WHATSAPP</a>
  <a className="btn ghost" href="tel:+61450930285"><FaPhone className="shrink-0"/> CALL 0450 930 285</a>
</form>
      </div>
    </div>
  </div></section>;
}
