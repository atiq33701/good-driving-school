import {BookButton} from './Layout';
export const products=[
 {title:'One hour driving lesson',price:'A$75.00',img:'/images/google/product-1-hour.jpg'},
 {title:'5 one hour driving lessons',price:'A$340.00',img:'/images/google/product-5-hours.jpg'},
 {title:'10 one hour driving lessons',price:'A$650.00',img:'/images/google/product-10-hours.jpg'},
 {title:'15 one hour driving lessons',price:'A$945.00',img:'/images/google/product-15-hours.jpg'},
 {title:'20 one hour driving lessons',price:'A$1,160.00',img:'/images/google/product-20-hours.jpg'},
 {title:'Test plus one hour driving lesson',price:'A$230.00',img:'/images/google/product-test-plus.jpg'}];
export default function ProductPrices(){return <section className="section"><div className="wrap">
<h2 className="reveal">Lesson Prices</h2><p className="sub reveal">Current lesson package prices.</p>
<div className="grid3">{products.map(p=><div className="card reveal" key={p.title}>
<img src={p.img} alt={p.title} style={{width:'100%',height:220,objectFit:'cover'}}/>
<div className="body"><h3>{p.title}</h3><p style={{fontSize:28,fontWeight:900,color:'#e30613'}}>{p.price}</p>
<BookButton cls="btn small">BOOK NOW</BookButton></div></div>)}</div></div></section>}
