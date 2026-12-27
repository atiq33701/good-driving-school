import {ReviewStrip,InfoGrid,Faq,VisitCard} from '../../components/RichSections';

import {PageHero} from '../../components/Layout';import {FaMoneyBillWave,FaClock,FaHandshake,FaPhone,FaWhatsapp} from 'react-icons/fa';
export default function P(){return <><PageHero title="Careers" sub="Join a 5.0-rated Melbourne driving school"/>
<section className="section"><div className="wrap narrow">
<h2 className="reveal">Are you a Qualified Driving Instructor? We want you!</h2>
<p className="sub reveal">Melbourne — Good Driving School is looking for automatic driving instructors to help our growing list of students. Flexible hours, supportive team, and students who rate us 5.0 from 330 Google reviews.</p>
<div className="grid3" style={{marginBottom:44}}>
{[[FaMoneyBillWave,'Competitive Pay','Great rates for qualified instructors.'], [FaClock,'Flexible Hours','Work times that suit your life.'], [FaHandshake,'Supportive Team','Backed by 330 five-star reviews.']].map(([Icon,t,p])=>
<div className="card reveal" key={t}><div className="body" style={{textAlign:'center',paddingTop:36}}><div className="ic" style={{fontSize:40}}><Icon/></div><h3>{t}</h3><p>{p}</p></div></div>)}
</div>
<p style={{textAlign:'center',fontWeight:700}}>Call us to arrange a chat, or submit the form below to apply now!</p>
<form className="form reveal"><h2 style={{textAlign:'left',fontSize:36}}>Apply Now</h2>
<label>First Name</label><input required/><label>Last Name</label><input required/>
<label>Phone</label><input required/><label>Email</label><input type="email" required/>
<label>Location / suburbs you are able to service</label><input/>
<label>Do you have working experience as a driving instructor? (Auto, Manual or Both)</label>
<select><option>Automatic</option><option>Manual</option><option>Both</option><option>No experience yet</option></select>
<label>Do you have an instructor's vehicle? If so, what year/model/transmission?</label><input/>
<label>Tell us about yourself</label><textarea rows="4"></textarea>
<button className="btn" style={{width:'100%'}}>SEND APPLICATION</button>
<p style={{textAlign:'center'}}>Or call <a href="tel:+61450930285" style={{color:'#e30613',fontWeight:800}}>+61 450 930 285</a> · <a href="https://wa.me/61450930285" target="_blank" rel="noreferrer" style={{color:'#1faa55',fontWeight:800}}><FaWhatsapp className="inline-icon"/> WhatsApp</a></p></form>
</div></section><InfoGrid title='Working With Us' items={[['Steady Students','A 5.0-rated school with 330 Google reviews brings regular bookings.'],['Flexible Roster','Choose hours that suit your life, including weekends.'],['Supportive Team','Learn from Hitesh and Kavi, praised by students daily.'],['Melbourne Base','377 Russell Street, CBD pickups and nearby suburbs.']]}/><ReviewStrip/><VisitCard/><Faq items={[['What do I need to apply?','A current driving instructor qualification and a suitable dual-control vehicle are ideal — tell us what you have in the form.'],['Auto or manual?','We mainly teach automatic; manual experience is a bonus.'],['How do I start?','Send the form, or call +61 450 930 285 for a chat.']]}/></>}