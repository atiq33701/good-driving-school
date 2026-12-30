import {ReviewStrip,Steps,Faq,defaultFaq,PhotoGallery} from '../../components/RichSections';
import {BookButton} from '../../components/Layout';
import {Stars} from '../../components/Icons';
import {FaMapMarkerAlt,FaWheelchair,FaLaptop} from 'react-icons/fa';

export const metadata={title:'Locations | Good Driving School Melbourne',description:'Good Driving School, 377 Russell Street, Melbourne, Victoria 3000. Open 24 hours. Call +61 450 930 285.'};

const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const areas=['Melbourne CBD','Carlton','Fitzroy','North Melbourne','West Melbourne','Southbank','Docklands','Parkville','Brunswick','Richmond','South Yarra','Prahran','St Kilda','Footscray','Kensington','Ascot Vale','Moonee Ponds','Essendon','Coburg','Thornbury','Northcote','Collingwood','Abbotsford','Hawthorn','Kew','Camberwell','Box Hill','Glen Waverley','Dandenong','Sunshine'];

function Col({title,bookLabel,children}){
  return <div className="loc-col reveal">
    <h2>{title}</h2>
    <dl className="loc-rows">
      <div><dt>Phone:</dt><dd><a className="loc-red" href="tel:+61450930285">+61 450 930 285</a></dd></div>
      <div><dt>WhatsApp:</dt><dd><a className="loc-red" href="https://wa.me/61450930285" target="_blank" rel="noreferrer">+61 450 930 285</a></dd></div>
      <div><dt>Mobile:</dt><dd><a href="tel:+61450930285">0450 930 285</a></dd></div>
      {children}
      <div className="loc-hours"><dt>Opening<br/>Hours:</dt><dd>{days.map(d=><p key={d}><span>{d}</span><span>Open 24 hours</span></p>)}</dd></div>
    </dl>
    <BookButton cls="btn loc-book">{bookLabel}</BookButton>
  </div>;
}

export default function P(){return <section className="section loc-section"><div className="wrap">
<h1 className="loc-h1 reveal">Good Driving School in Melbourne and other locations</h1>
<p className="flex flex-wrap items-center gap-2.5 text-xl"><span className="inline-flex gap-0.5 text-[#ffb400]"><Stars/></span> <b>5.0</b> <span className="text-neutral-500">333 Google reviews</span></p>

<div className="loc-cols">
  <Col title="MELBOURNE CBD" bookLabel="BOOK NOW">
    <div><dt>Pickup address:</dt><dd>377 Russell Street, Melbourne, Victoria 3000</dd></div>
  </Col>
  <Col title="NEARBY AREAS" bookLabel="BOOK NOW IN MELBOURNE">
    <div><dt>Pickup:</dt><dd>Melbourne CBD and nearby suburbs — Carlton, Fitzroy, North Melbourne, Southbank, Docklands and more</dd></div>
    <div><dt>Nearby:</dt><dd>RMIT University, Melbourne Central, State Library Victoria, Franklin St, Victoria St, La Trobe St</dd></div>
  </Col>
</div>

<p className="loc-note reveal"><FaMapMarkerAlt/> Appointment required · <FaWheelchair/> Wheelchair-accessible parking · <FaLaptop/> Online classes available</p>

<img loading="lazy" decoding="async" className="mt-9 block h-60 w-full object-cover sm:h-80" src="/images/google/locations-banner.webp" alt="Good Driving School Melbourne CBD"/>

<figure className="mx-auto mt-9 w-full max-w-4xl">
  <iframe title="Good Driving School, 377 Russell Street, Melbourne, Victoria 3000" loading="lazy"
   className="block h-[340px] w-full border border-neutral-300 sm:h-[420px]"
   src="https://www.google.com/maps?q=377%20Russell%20Street%20Melbourne%20VIC%203000&output=embed"/>
  <figcaption className="py-5 text-center">
   <a className="text-[19px] text-brand-red hover:underline" href="https://www.google.com/maps/search/?api=1&query=377+Russell+Street+Melbourne+VIC+3000" target="_blank" rel="noreferrer">Open in Google Maps</a>
  </figcaption>
</figure>

<p className="loc-areas-link reveal"><a href="#areas-covered">View all Areas Covered</a></p>

<h2 id="areas-covered" className="mt-11">Areas Covered</h2>
<p className="sub reveal">Tap your suburb to start booking — or call <a href="tel:+61450930285" className="font-extrabold text-brand-red">+61 450 930 285</a> if yours isn't listed.</p>
<div className="area-grid reveal"><a href="/locations/melbourne-cbd">Melbourne CBD</a>{areas.map(a=><a key={a} href={['Carlton','Fitzroy','Brunswick','Richmond','South Yarra','Footscray','Preston','Coburg','Essendon'].includes(a)?'/locations/'+a.toLowerCase().replaceAll(' ','-'):'/book-now?suburb='+encodeURIComponent(a)}>{a}</a>)}</div>
</div><PhotoGallery title="Driving Lessons Around Melbourne" sub="Melbourne CBD, Carlton and nearby suburbs." images={[['/images/google/melbourne-student-1.webp','Driving lessons near Melbourne University'],['/images/google/melbourne-student-2.webp','Driving school student in Carlton'],['/images/google/melbourne-student-3.webp','Driving student in Melbourne'],['/images/google/melbourne-student-4.webp','Good Driving School student in Carlton']]}/><ReviewStrip/><Steps/><Faq items={defaultFaq.slice(0,4)}/></section>}
