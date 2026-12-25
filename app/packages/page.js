import {ReviewStrip,InfoGrid,Steps,Faq,defaultFaq} from '../../components/RichSections';

import {PageHero,BookButton} from '../../components/Layout';import {FaPhone,FaWhatsapp} from 'react-icons/fa';
export default function P(){return <><PageHero title="Packages" sub="Gift vouchers and lesson packs — Melbourne"/>
<section className="section"><div className="wrap narrow">
<img className="reveal banner-img" src="/images/3.jpg" alt="Happy student with licence"/>
<h2 className="reveal">Gift Vouchers</h2>
<p className="sub reveal">Give the gift of driving. Vouchers can be used toward automatic lessons at Good Driving School, Melbourne — the recipient simply books by phone or WhatsApp.</p>
<div className="voucher-list">
{[null,200,300,400,500].map(v=>
<div className="voucher reveal" key={v||'any'}>
<div><h3>{v?('$'+v+' GIFT VOUCHER'):'GIFT VOUCHER'}</h3><p>{v?'Toward automatic driving lessons':'Choose your own amount — call us'}</p></div>
<BookButton cls="btn small">ADD TO CART</BookButton></div>)}
</div>
<p className="area-note">Questions? Call <a href="tel:+61413777677" style={{color:'#e30613',fontWeight:800}}>+61 413 777 677</a> or <a href="https://wa.me/61413777677" target="_blank" rel="noreferrer" style={{color:'#1faa55',fontWeight:800}}><FaWhatsapp className="inline-icon"/> WhatsApp us</a>.</p>
</div></section><InfoGrid title='Lesson Packs' items={[['Single Lesson','One focused automatic lesson to assess your skills.'],['5 Lesson Pack','Build skills and logbook hours with a plan.'],['10 Lesson Pack','Best value for beginners through to test-ready.'],['Test Day Pack','Pre-test lesson plus our car for your VicRoads test.']]}/><Steps/><ReviewStrip/><Faq items={defaultFaq}/></>}