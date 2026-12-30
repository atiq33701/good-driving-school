export const products=[
 {title:'One hour driving lesson',price:'A$75.00',img:'/images/google/product-1-hour.webp'},
 {title:'5 hour driving lessons',price:'A$340.00',img:'/images/google/product-5-hours.webp'},
 {title:'10 hour driving lessons',price:'A$650.00',img:'/images/google/product-10-hours.webp'},
 {title:'15 hour driving lessons',price:'A$945.00',img:'/images/google/product-15-hours.webp'},
 {title:'20 hour driving lessons',price:'A$1,200.00',img:'/images/google/product-20-hours.webp'},
 {title:'Test plus one hour driving lesson',price:'A$230.00',img:'/images/google/product-test-plus.webp'}];
export default function ProductPrices(){return <section className="py-14 sm:py-[76px]"><div className="mx-auto max-w-[1240px] px-4 sm:px-5">
<h2 className="text-center font-condensed text-4xl font-extrabold uppercase leading-none sm:text-[52px]">Lesson Prices</h2>
<p className="mx-auto mb-10 mt-2 max-w-[680px] text-center text-[17px] leading-relaxed text-neutral-600">Current lesson package prices.</p>
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map(p=>(
 <div className="overflow-hidden rounded-xl border-2 border-neutral-200 bg-white transition duration-300 hover:-translate-y-2 hover:border-brand-ink hover:shadow-[0_18px_34px_rgba(0,0,0,0.15)]" key={p.title}>
  <img loading="lazy" decoding="async" src={p.img} alt={p.title} className="block h-[220px] w-full object-cover"/>
  <div className="p-6">
   <h3 className="font-condensed text-[28px] font-bold uppercase leading-tight">{p.title}</h3>
   <p className="my-2 text-[28px] font-black text-brand-red">{p.price}</p>
   <a className="btn small" href={`https://wa.me/61450930285?text=${encodeURIComponent(`Hi Good Driving School, I would like to book: ${p.title} (${p.price}).`)}`} target="_blank" rel="noreferrer">BOOK NOW</a>
  </div>
 </div>))}</div></div></section>}