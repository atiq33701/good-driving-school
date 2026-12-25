import {Steps,Faq,defaultFaq,VisitCard} from '../../components/RichSections';
import TestimonialCards from '../../components/TestimonialCards';
export const metadata={title:'Testimonials | Good Driving School Melbourne',description:'5.0 rated from 330 Google reviews. Good Driving School, 8/401 Swanston St Melbourne. Call 0413 777 677.'};
export default function P(){return <><section className="section t-section"><div className="wrap"><TestimonialCards/></div></section><Steps/><VisitCard/><Faq items={defaultFaq}/></>}
