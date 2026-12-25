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
 return <div className="reviews-marquee reveal in" aria-label="Google reviews">
  <div className="reviews-track">
   {loop.map(([q,n],i)=><div className="card review-card" key={i} aria-hidden={i>=reviews.length}>
    <div className="body"><p className="stars"><Stars/></p><p className="quote">“{q}”</p>
    <p className="who">{n} <span>· Google review</span></p></div></div>)}
  </div>
 </div>;
}
