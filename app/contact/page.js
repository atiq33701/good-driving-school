import {ReviewStrip,Steps,Faq,defaultFaq,VisitCard} from '../../components/RichSections';

import {PageHero} from '../../components/Layout';import {Stars} from '../../components/Icons';import {FaPhone,FaWhatsapp,FaMapMarkerAlt,FaGlobe} from 'react-icons/fa';
export const metadata={title:'Contact Good Driving School Melbourne | 377 Russell Street',description:'Contact Good Driving School at 377 Russell Street, Melbourne VIC 3000. Call or WhatsApp +61 450 930 285, open 24 hours.'};
export default function P(){return <><PageHero title="Contact Good Driving School Melbourne" sub="We reply fast — open 24 hours"/>
<section className="section"><div className="wrap"><div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
<div className="card reveal"><div className="body pt-9"><h3>Good Driving School</h3>
<p><FaMapMarkerAlt className="mr-1.5 inline-block align-[-0.125em]"/> 377 Russell Street, Melbourne, Victoria 3000</p>
<p className="foot-phone text-brand-red"><a href="tel:+61450930285" className="inline-flex items-center gap-1.5"><FaPhone className="shrink-0"/> 0450 930 285</a></p>
<p><a href="https://wa.me/61450930285" target="_blank" rel="noreferrer" className="font-extrabold text-green-600 inline-flex items-center gap-1.5"><FaWhatsapp className="shrink-0"/> Chat on WhatsApp</a></p>
<p><FaGlobe className="mr-1.5 inline-block align-[-0.125em]"/> gooddrivingschool.com.au<br/><span className="stars"><Stars/></span> 5.0 · 333 reviews</p></div></div>
<form className="form m-0 max-w-none">
<label>Name</label><input required/><label>Email</label><input type="email" required/><label>Phone</label><input required/><label>Suburb</label><input/>
<label>Subject</label><select><option>General Enquiry</option><option>Automatic Lessons</option><option>Test Day Package</option><option>Gift Vouchers</option><option>Reschedule / Cancel</option></select>
<label>Enquiry</label><textarea rows="4"></textarea><button className="btn w-full">SEND</button></form>
</div></div></section><VisitCard/><Steps/><ReviewStrip/><Faq items={defaultFaq.slice(0,4)}/></>}