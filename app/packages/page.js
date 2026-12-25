import {ReviewStrip,InfoGrid,Steps,Faq,defaultFaq} from '../../components/RichSections';

import {PageHero,BookButton} from '../../components/Layout';import {FaPhone,FaWhatsapp} from 'react-icons/fa';import ProductPrices from '../../components/ProductPrices';
export default function P(){return <><PageHero title="Packages" sub="Lesson packs and exact prices — Melbourne"/>
<section className="section"><div className="wrap narrow">
<img className="reveal banner-img" src="/images/3.jpg" alt="Happy student with licence"/>
<h2 className="reveal">Lesson Packages & Prices</h2><p className="sub reveal">Exact prices from our Google Business listing.</p></div><ProductPrices/><div className="wrap narrow"><p className="area-note">Questions? Call <a href="tel:+61413777677" style={{color:'#e30613',fontWeight:800}}>+61 413 777 677</a> or <a href="https://wa.me/61413777677" target="_blank" rel="noreferrer" style={{color:'#1faa55',fontWeight:800}}><FaWhatsapp className="inline-icon"/> WhatsApp us</a>.</p>
</div></section><InfoGrid title='Lesson Packs' items={[['One hour driving lesson','A$75.00'],['5 one hour driving lessons','A$335.00'],['10 one hour driving lessons','A$640.00'],['Test plus one hour driving lesson','A$230.00']]}/><Steps/><ReviewStrip/><Faq items={defaultFaq}/></>}