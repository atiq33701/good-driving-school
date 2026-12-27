import './globals.css';import Shell from '../components/Layout';
export const metadata={title:'Good Driving School Melbourne | Automatic Driving Lessons',description:'5.0 rated automatic driving lessons in Melbourne CBD. 377 Russell Street. Call +61 450 930 285.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}
