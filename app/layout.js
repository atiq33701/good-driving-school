import './globals.css';import Shell from '../components/Layout';import {SiteSchema} from '../components/Schema';
export const metadata={title:'Good Driving School Melbourne | Automatic Driving Lessons',description:'5.0 rated automatic driving lessons in Melbourne CBD. Log book hours packages, VicRoads test preparation and patient instructors.',icons:{icon:'/favicon.svg'},verification:{google:'TEUOuH_Zfe3-ySyPcvCu3ou96PrVCuxIKlkk_B9krbQ'}};
export default function RootLayout({children}){return <html lang="en"><body><SiteSchema/><Shell>{children}</Shell></body></html>}
