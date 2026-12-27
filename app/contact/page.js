import {ReviewStrip,Steps,Faq,defaultFaq,VisitCard} from '../../components/RichSections';

import {PageHero} from '../../components/Layout';import {Stars} from '../../components/Icons';import {FaPhone,FaWhatsapp,FaMapMarkerAlt,FaGlobe} from 'react-icons/fa';
export default function P(){return <><PageHero title="Enquiry" sub="We reply fast — open 24 hours"/>
<section className="section"><div className="wrap"><div className="grid3" style={{gridTemplateColumns:'1fr 1.4fr'}}>
<div className="card reveal"><div className="body" style={{paddingTop:36}}><h3>Good Driving School</h3>
<p><FaMapMarkerAlt className="inline-icon"/> 377 Russell Street, Melbourne, Victoria 3000</p>
<p className="foot-phone" style={{color:'#e30613'}}><a href="tel:+61450930285"><FaPhone className="inline-icon"/> 0450 930 285</a></p>
<p><a href="https://wa.me/61450930285" target="_blank" rel="noreferrer" style={{color:'#1faa55',fontWeight:800}}><FaWhatsapp className="inline-icon"/> Chat on WhatsApp</a></p>
<p><FaGlobe className="inline-icon"/> gooddrivingschool.com.au<br/><span className="stars"><Stars/></span> 5.0 · 330 reviews</p></div></div>
<form className="form reveal" style={{margin:0,maxWidth:'none'}}>
<label>Name</label><input required/><label>Email</label><input type="email" required/><label>Phone</label><input required/><label>Suburb</label><input/>
<label>Subject</label><select><option>General Enquiry</option><option>Automatic Lessons</option><option>Manual Lessons</option><option>Test Day Package</option><option>Gift Vouchers</option><option>Reschedule / Cancel</option></select>
<label>Enquiry</label><textarea rows="4"></textarea><button className="btn" style={{width:'100%'}}>SEND</button></form>
</div></div></section><VisitCard/><Steps/><ReviewStrip/><Faq items={defaultFaq}/></>}