import {Stars} from './Icons';
const reviews=[
 ['Best driving school I have ever come across. Thanks to Kavi, I passed my drive test — everything taught in one 2-hour lesson.','Elisha T.'],
 ['A very patient and professional instructor who explains everything clearly and makes you feel comfortable behind the wheel.','Pranjal S.'],
 ['Excellent experience learning with Kavi. Patient, professional, and clear — helped me build real confidence.','Yatharth S.'],
 ['Calm, clear teaching in Melbourne traffic. Parking and observation finally clicked for me.','Google Reviewer'],
 ['Great automatic lessons for a beginner. Smooth braking, steering and confidence from lesson one.','Google Reviewer'],
 ['Focused practice, no wasted time. I felt test-ready much sooner than I expected.','Google Reviewer'],
];
export default function ReviewsMarquee(){
 const loop=[...reviews,...reviews];
 return <div className="reviews-marquee" aria-label="Google reviews">
  <div className="reviews-track">
   {loop.map(([q,n],i)=>(
    <div className="w-[85vw] max-w-[380px] shrink-0 rounded-xl border-2 border-neutral-200 bg-white p-6" key={i} aria-hidden={i>=reviews.length}>
     <p className="text-amber-500"><Stars/></p>
     <p className="mt-3 text-[19px] leading-relaxed text-neutral-800">“{q}”</p>
     <p className="mt-4 font-extrabold">{n} <span className="text-brand-red">· Google review</span></p>
    </div>))}
  </div>
 </div>;
}
