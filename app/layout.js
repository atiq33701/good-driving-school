import './globals.css';import Shell from '../components/Layout';
export const metadata={title:'Good Driving School Melbourne | Automatic Driving Lessons',description:'5.0 rated automatic driving lessons in Melbourne CBD. 8/401 Swanston St. Call +61 413 777 677.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}
