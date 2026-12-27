import {ReviewStrip,InfoGrid,Steps,Faq,defaultFaq} from '../../components/RichSections';

import {PageHero,BookButton} from '../../components/Layout';import {FaPhone,FaWhatsapp} from 'react-icons/fa';import ProductPrices from '../../components/ProductPrices';
export default function P(){return <><PageHero title="Packages" sub="Lesson packs and exact prices — Melbourne"/>
<section className="section"><div className="wrap narrow">
<img className="reveal banner-img" src="/images/google/packages-banner.jpg" alt="Happy student with licence"/>
<h2 className="reveal">Lesson Packages & Prices</h2><p className="sub reveal">Current lesson package prices.</p></div><ProductPrices/><div className="wrap narrow"><p className="area-note">Questions? Call <a href="tel:+61450930285" style={{color:'#e30613',fontWeight:800}}>+61 450 930 285</a> or <a href="https://wa.me/61450930285" target="_blank" rel="noreferrer" style={{color:'#1faa55',fontWeight:800}}><FaWhatsapp className="inline-icon"/> WhatsApp us</a>.</p>
</div></section><InfoGrid title='Lesson Packs' items={[['One hour driving lesson','A$75.00'],['5 one hour driving lessons','A$340.00'],['10 one hour driving lessons','A$650.00'],['15 one hour driving lessons','A$945.00'],['20 one hour driving lessons','A$1,160.00'],['Test plus one hour driving lesson','A$230.00']]}/><Steps/><ReviewStrip/><Faq items={defaultFaq}/></>}