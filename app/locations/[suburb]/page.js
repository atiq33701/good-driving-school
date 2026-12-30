import Link from 'next/link';
import {notFound} from 'next/navigation';
import {suburbs,suburbBySlug} from '../../../components/suburbs';
import {FaqSchema} from '../../../components/Schema';
export function generateStaticParams(){return suburbs.map(s=>({suburb:s.slug}));}
export function generateMetadata({params}){const s=suburbBySlug[params.suburb];if(!s)return{};return{title:`Driving Lessons in ${s.name} | Good Driving School`,description:`Automatic driving lessons in ${s.name} with pickup, local-road coaching and packages from $75/hour. Rated 5.0 from 333 Google reviews. Open 24 hours.`,alternates:{canonical:`https://gooddrivingschool.au/locations/${s.slug}`}};}
export default function Page({params}){const s=suburbBySlug[params.suburb];if(!s)notFound();const service={'@context':'https://schema.org','@type':'Service',name:`Automatic driving lessons in ${s.name}`,serviceType:'Driving lessons',areaServed:{'@type':'Place',name:s.name},provider:{'@type':['LocalBusiness','EducationalOrganization'],name:'Good Driving School',url:'https://gooddrivingschool.au/',telephone:'+61 450 930 285'},offers:{'@type':'Offer',price:'75',priceCurrency:'AUD'}};const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://gooddrivingschool.au/'},{'@type':'ListItem',position:2,name:'Locations',item:'https://gooddrivingschool.au/locations'},{'@type':'ListItem',position:3,name:s.name,item:`https://gooddrivingschool.au/locations/${s.slug}`}]};
return <main className="wrap" style={{padding:'48px 20px',maxWidth:900,margin:'0 auto'}}>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(service)}}/>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(crumbs)}}/>
<FaqSchema items={s.faqs}/>
<p><Link href="/locations">Locations</Link> / {s.name}</p>
<h1>Driving Lessons in {s.name}</h1>
<p>{s.intro}</p>
<p>Rated 5.0 from 333 Google reviews. Lessons from $75/hour, with 5, 10 and 15 hour packages at $340, $650 and $945. Open 24 hours, by appointment.</p>
<h2>Local roads we practise on</h2><p>{s.roads}</p>
<h2>Pickup in {s.name}</h2><p>{s.pickup}</p>
<h2>Common learner challenges here</h2><p>{s.challenges}</p>
<h2>{s.name} driving lesson FAQs</h2>
{s.faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
<h2>Book a lesson</h2>
<p><Link href={`/book-now?suburb=${encodeURIComponent(s.name)}`}>Book a {s.name} driving lesson</Link> or call <a href="tel:+61450930285">+61 450 930 285</a>. See <Link href="/packages">packages and prices</Link> or <Link href="/lessons">how lessons work</Link>.</p>
<h2>Nearby areas</h2>
<ul>{s.nearby.map(slug=><li key={slug}><Link href={`/locations/${slug}`}>Driving lessons in {suburbBySlug[slug].name}</Link></li>)}</ul>
</main>;}
