import {ReviewStrip,InfoGrid,Faq} from '../../components/RichSections';

import {PageHero} from '../../components/Layout';import {FaMoneyBillWave,FaClock,FaHandshake,FaPhone,FaWhatsapp} from 'react-icons/fa';
export const metadata={title:'Driving Instructor Jobs in Melbourne | Good Driving School Careers',description:'Driving instructor careers with Good Driving School in Melbourne. Join a 5.0-rated automatic driving school based at 377 Russell Street.'};
export default function P(){return <><PageHero title="Driving Instructor Jobs in Melbourne" sub="Join a 5.0-rated Melbourne driving school"/>
<section className="section"><div className="wrap narrow">
<h2 className="reveal">Are you a Qualified Driving Instructor? We want you!</h2>
<p className="sub reveal">Melbourne — Good Driving School is looking for automatic driving instructors to help our growing list of students. Flexible hours, supportive team, and students who rate us 5.0 from 333 Google reviews.</p>
<div className="grid3 mb-11">
{[[FaMoneyBillWave,'Competitive Pay','Great rates for qualified instructors.'], [FaClock,'Flexible Hours','Work times that suit your life.'], [FaHandshake,'Supportive Team','Backed by 333 five-star reviews.']].map(([Icon,t,p])=>
<div className="card reveal" key={t}><div className="body pt-9 text-center"><div className="ic text-[40px]"><Icon/></div><h3>{t}</h3><p>{p}</p></div></div>)}
</div>
<p className="text-center font-bold">Call us to arrange a chat, or submit the form below to apply now!</p>
<form className="form reveal"><h2 className="text-left text-4xl">Apply Now</h2>
<label>First Name</label><input required/><label>Last Name</label><input required/>
<label>Phone</label><input required/><label>Email</label><input type="email" required/>
<label>Location / suburbs you are able to service</label><input/>
<label>Do you have working experience as a driving instructor?</label>
<select><option>Automatic</option><option>No experience yet</option></select>
<label>Do you have an instructor's vehicle? If so, what year/model/transmission?</label><input/>
<label>Tell us about yourself</label><textarea rows="4"></textarea>
<button className="btn w-full">SEND APPLICATION</button>
<p className="mt-4 text-center">Or call <a href="tel:+61450930285" className="font-extrabold text-brand-red">+61 450 930 285</a> · <a href="https://wa.me/61450930285" target="_blank" rel="noreferrer" className="font-extrabold text-green-600 inline-flex items-center gap-1.5"><FaWhatsapp className="shrink-0"/> WhatsApp</a></p></form>
</div></section><InfoGrid title='Working With Us' items={[['Steady Students','A 5.0-rated school with 333 Google reviews brings regular bookings.'],['Flexible Roster','Choose hours that suit your life, including weekends.'],['Supportive Team','Learn from Hitesh and Kavi, praised by students daily.'],['Melbourne Base','377 Russell Street, CBD pickups and nearby suburbs.']]}/><ReviewStrip/><Faq items={[['What do I need to apply?','A current driving instructor qualification and a suitable dual-control vehicle are ideal — tell us what you have in the form.'],['Auto or manual?','All of our lessons are automatic, so automatic experience is all you need.'],['How do I start?','Send the form, or call +61 450 930 285 for a chat.'],
['Do I need my own vehicle?','An instructor vehicle with dual controls is ideal. If you do not have one yet, tell us in the form or call +61 450 930 285 and we will talk through your options.'],
['What qualifications do I need?','A current driving instructor qualification that is valid in Victoria. Please mention what you hold in the application form so we can confirm the details with you.'],
['Where would I be teaching?','Our base is 377 Russell Street, Melbourne, Victoria 3000, with students in the Melbourne CBD and nearby suburbs. Tell us which suburbs you can service in the form.'],
['Can I choose my own hours?','Yes. Hours are flexible and can include weekends. Good Driving School is open 24 hours by appointment, so you can pick times that suit your life.'],
['Do you hire part-time instructors?','Yes. You can work the hours that suit you. Let us know your availability when you apply.'],
['How are students booked in?','Students find us through our Google reviews, phone, WhatsApp and the online booking timetable. We keep you in touch with students who need your lesson times.'],
['How much can I earn?','We offer competitive rates for qualified instructors. Exact figures depend on your hours, vehicle and experience, so call +61 450 930 285 to discuss it directly.'],
['Do I need previous experience as an instructor?','Experience is a plus, but tell us where you are at. The form includes a "No experience yet" option and we are happy to have a chat.'],
['Will I get support from the team?','Yes. You will be part of a supportive team and can learn from instructors Hitesh and Kavi, who our students praise daily.'],
['Do I need to teach manual lessons?','No. We only offer automatic lessons, so you do not need any manual teaching experience.'],
['How quickly will you reply?','We aim to reply as soon as we can. Calling or messaging us on WhatsApp at +61 450 930 285 is usually the quickest way to get a chat arranged.'],
['Who do I contact with more questions?','Call or WhatsApp +61 450 930 285, or send the Apply Now form above and we will get back to you.']]}/></>}