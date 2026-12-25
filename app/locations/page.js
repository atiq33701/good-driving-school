import {ReviewStrip,Steps,Faq,defaultFaq} from '../../components/RichSections';
import {BookButton} from '../../components/Layout';
import {Stars} from '../../components/Icons';
import {FaMapMarkerAlt,FaWheelchair,FaLaptop} from 'react-icons/fa';

export const metadata={title:'Locations | Good Driving School Melbourne',description:'Good Driving School, 8/401 Swanston St, Melbourne VIC 3000. Open 24 hours. Call +61 413 777 677.'};

const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const areas=['Melbourne CBD','Carlton','Fitzroy','North Melbourne','West Melbourne','Southbank','Docklands','Parkville','Brunswick','Richmond','South Yarra','Prahran','St Kilda','Footscray','Kensington','Ascot Vale','Moonee Ponds','Essendon','Coburg','Thornbury','Northcote','Collingwood','Abbotsford','Hawthorn','Kew','Camberwell','Box Hill','Glen Waverley','Dandenong','Sunshine'];

function Col({title,bookLabel,children}){
  return <div className="loc-col reveal">
    <h2>{title}</h2>
    <dl className="loc-rows">
      <div><dt>Phone:</dt><dd><a className="loc-red" href="tel:+61413777677">+61 413 777 677</a></dd></div>
      <div><dt>WhatsApp:</dt><dd><a className="loc-red" href="https://wa.me/61413777677" target="_blank" rel="noreferrer">+61 413 777 677</a></dd></div>
      <div><dt>Mobile:</dt><dd><a href="tel:+61413777677">0413 777 677</a></dd></div>
      {children}
      <div className="loc-hours"><dt>Opening<br/>Hours:</dt><dd>{days.map(d=><p key={d}><span>{d}</span><span>Open 24 hours</span></p>)}</dd></div>
    </dl>
    <BookButton cls="btn loc-book">{bookLabel}</BookButton>
  </div>;
}

export default function P(){return <section className="section loc-section"><div className="wrap">
<h1 className="loc-h1 reveal">Good Driving School in Melbourne and other locations</h1>
<p className="t-rating reveal"><span className="t-stars"><Stars/></span> <b>5.0</b> <span>330 Google reviews</span></p>

<div className="loc-cols">
  <Col title="MELBOURNE CBD" bookLabel="BOOK NOW">
    <div><dt>Address:</dt><dd>8/401 Swanston St, Melbourne VIC 3000, Australia</dd></div>
    <div><dt>Plus code:</dt><dd>5XMP+3C Melbourne, Victoria</dd></div>
  </Col>
  <Col title="NEARBY AREAS" bookLabel="BOOK NOW IN MELBOURNE">
    <div><dt>Pickup:</dt><dd>Melbourne CBD and nearby suburbs — Carlton, Fitzroy, North Melbourne, Southbank, Docklands and more</dd></div>
    <div><dt>Nearby:</dt><dd>RMIT University, Melbourne Central, State Library Victoria, Franklin St, Victoria St, La Trobe St</dd></div>
  </Col>
</div>

<p className="loc-note reveal"><FaMapMarkerAlt/> Appointment required · <FaWheelchair/> Wheelchair-accessible parking · <FaLaptop/> Online classes available</p>

<img className="reveal" src="/images/11.jpg" alt="Good Driving School Melbourne CBD" style={{width:'100%',height:320,objectFit:'cover',marginTop:36,display:'block'}}/>

<div className="loc-maps reveal">
  <figure>
    <iframe title="Good Driving School, 8/401 Swanston St Melbourne" loading="lazy" src="https://www.google.com/maps?q=Good%20Driving%20School%208%2F401%20Swanston%20St%20Melbourne%20VIC%203000&output=embed"/>
    <figcaption><a href="https://www.google.com/maps/search/?api=1&query=Good+Driving+School+8%2F401+Swanston+St+Melbourne" target="_blank" rel="noreferrer">Open in Google Maps</a></figcaption>
  </figure>
  <figure>
    <iframe title="Melbourne CBD pickup area" loading="lazy" src="https://www.google.com/maps?q=Melbourne%20CBD%20VIC%203000&output=embed"/>
    <figcaption><a href="https://www.google.com/maps/search/?api=1&query=Melbourne+CBD+VIC+3000" target="_blank" rel="noreferrer">Open in Google Maps</a></figcaption>
  </figure>
</div>

<p className="loc-areas-link reveal"><a href="#areas-covered">View all Areas Covered</a></p>

<h2 id="areas-covered" className="reveal" style={{marginTop:44}}>Areas Covered</h2>
<p className="sub reveal">Tap your suburb to start booking — or call <a href="tel:+61413777677" style={{color:'#e30613',fontWeight:800}}>+61 413 777 677</a> if yours isn't listed.</p>
<div className="area-grid reveal">{areas.map(a=><a key={a} href={'/book-now?suburb='+encodeURIComponent(a)}>{a}</a>)}</div>
</div><ReviewStrip/><Steps/><Faq items={defaultFaq}/></section>}
