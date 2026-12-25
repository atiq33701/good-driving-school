import {ReviewStrip,Steps,Faq,defaultFaq,VisitCard} from '../../components/RichSections';
import BookingTimetable from '../../components/BookingTimetable';
export const metadata={title:'Book Kavi | Good Driving School Melbourne',description:'Book automatic driving lessons with Kavi in Melbourne CBD. Call 0413 777 677, open 24 hours.'};
export default function P({searchParams}){return <><BookingTimetable suburb={searchParams?.suburb||''}/><Steps/><ReviewStrip/><VisitCard/><Faq items={defaultFaq}/></>}
