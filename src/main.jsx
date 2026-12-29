import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ShoppingBag, Search, Menu, X, Plus, Minus, ArrowRight, Instagram, Sparkles, MessageCircle, Heart } from 'lucide-react';
import './styles.css';

const soapNames = [
  ['Goat Milk Coffee',180], ['Shea Butter Rose',180], ['Shea Butter Lavender',180],
  ['Shea Butter Sandalwood',180], ['Shea Butter Wild Turmeric',180], ['Shea Butter Saffron',180],
  ['Aloe Vera Glycerine',150], ['Aloe Vera Rose',150], ['Lavender',150], ['Rose',150],
  ['Orange Peel',150], ['Ubtan',150], ['Saffron',150], ['Sandalwood',150], ['Vanilla',150],
  ['Charcoal',150], ['Multani Mitti',150], ['Moroccan Nila Soap (100g)',170,'Confirm launch price']
];
const bodyWashNames = ['Rose','Vanilla','Lavender','White Oudh','Ocean Breeze','Saffron','Mixed Berries'];
const products = [
  ...soapNames.map(([name,price,note],i)=>({id:`soap-${i}`,name,category:'Handmade soaps',price,note:note || 'Handmade soap',image:'/products/soap-collection.png',imageAlt:'Sparks N Scents handmade soap collection'})),
  ...bodyWashNames.map((name,i)=>({id:`wash-${i}`,name:`${name} Body Wash`,category:'Body washes',price:250,note:'250 ml bottle',image:'/products/body-wash.png',imageAlt:'Sparks N Scents body wash bottles'})),
  {id:'lip-1',name:'Fruity Blast Lip Balm',category:'Lip care',price:129,note:'5g',visual:'lip'},
  {id:'lip-2',name:'Lip Balm',category:'Lip care',price:500,note:'25g',visual:'lip'},
  {id:'lip-3',name:'Lip Balm Stick',category:'Lip care',price:200,note:'Lip care',visual:'lip'},
];
const categories=['All','Handmade soaps','Body washes','Lip care'];
const phone='9791527036';

function App(){
 const [cart,setCart]=useState([]),[cartOpen,setCartOpen]=useState(false),[menuOpen,setMenuOpen]=useState(false),[searchOpen,setSearchOpen]=useState(false),[query,setQuery]=useState(''),[activeCategory,setActiveCategory]=useState('All');
 const count=cart.reduce((s,i)=>s+i.qty,0), total=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const shown=useMemo(()=>products.filter(p=>(activeCategory==='All'||p.category===activeCategory)&&`${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())),[activeCategory,query]);
 function add(p){setCart(old=>{const found=old.find(i=>i.id===p.id);return found?old.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i):[...old,{...p,qty:1}]});setCartOpen(true)}
 function changeQty(id,d){setCart(old=>old.map(i=>i.id===id?{...i,qty:i.qty+d}:i).filter(i=>i.qty>0))}
 function orderOnWhatsApp(){const lines=cart.map(i=>`${i.name} x ${i.qty} — ₹${i.price*i.qty}`).join('\n');const msg=`Hello Sparks N Scents! I'd like to place an order:\n\n${lines}\n\nSubtotal: ₹${total}\n\nPlease let me know the delivery charges and payment options.`;window.open(`https://wa.me/91${phone}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer')}
 return <>
  <div className="announcement">Thoughtfully made. Beautifully simple. <span>✧</span> A little self-care, made with love.</div>
  <header className="header">
   <button className="icon-btn mobile-menu" aria-label="Toggle menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
   <a className="brand-logo" href="#home" aria-label="Sparks N Scents home"><img src="/sparks-n-scents-logo.webp" alt="Sparks N Scents handmade bath and body"/></a>
   <nav className={menuOpen?'nav nav-open':'nav'}><a href="#home" onClick={()=>setMenuOpen(false)}>Home</a><a href="#shop" onClick={()=>setMenuOpen(false)}>Shop</a><a href="#story" onClick={()=>setMenuOpen(false)}>Our story</a><a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a></nav>
   <div className="header-actions"><button className="icon-btn" aria-label="Search products" onClick={()=>setSearchOpen(!searchOpen)}><Search/></button><button className="bag-btn" onClick={()=>setCartOpen(true)} aria-label={`Shopping bag, ${count} items`}><ShoppingBag/><span>Bag</span><b>{count}</b></button></div>
  </header>
  {searchOpen&&<div className="search-strip"><Search size={17}/><input autoFocus placeholder="Search soaps, body washes and more..." value={query} onChange={e=>{setQuery(e.target.value);document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})}}/><button onClick={()=>{setQuery('');setSearchOpen(false)}}><X size={18}/></button></div>}
  <main>
   <section className="hero" id="home"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> HANDMADE BATH & BODY</div><h1>Make space for<br/><em>little lovely rituals.</em></h1><p>Thoughtfully made bath and body treats to bring a little joy to your everyday self-care.</p><a className="primary-btn" href="#shop">Shop the collection <ArrowRight size={17}/></a><div className="hero-note"><span>♡</span> A little self-care, made with love.</div></div><div className="hero-art"><div className="hero-blob"></div><img className="hero-photo" src="/products/soap-collection.png" alt="Handmade soaps by Sparks N Scents"/><div className="round-stamp">Thoughtfully<br/>made<br/><b>with love</b></div><div className="flower flower-one">✿</div><div className="flower flower-two">✿</div></div></section>
   <section className="trust-row"><div><span>✧</span> Handmade bath & body</div><div><span>♡</span> Thoughtfully made</div><div><span>❀</span> Lovely little gifts</div></section>
   <section className="shop-section section-wrap" id="shop"><div className="section-heading"><div><div className="eyebrow">FIND YOUR EVERYDAY FAVOURITE</div><h2>Shop the <em>collection</em></h2><p>Explore handmade soaps, body washes and lip care.</p></div><a className="text-link" href="#contact">Need a recommendation? <ArrowRight size={16}/></a></div>
    <div className="filters">{categories.map(c=><button key={c} className={activeCategory===c?'filter active':'filter'} onClick={()=>setActiveCategory(c)}>{c}</button>)}</div>
    <div className="product-grid">{shown.map(p=><article className="product-card" key={p.id}><div className={`product-image ${p.visual==='lip'?'visual-lip':''}`}>{p.image?<img src={p.image} alt={p.imageAlt}/>:<div className="lip-art"><Heart size={35}/><span>little lip love</span></div>}<span className="product-tag">{p.category}</span><button className="quick-add" onClick={()=>add(p)} aria-label={`Add ${p.name} to bag`}><Plus/></button></div><div className="product-info"><div><h3>{p.name}</h3><p>{p.note}</p></div><strong>₹{p.price}</strong></div></article>)}</div>
    {shown.length===0&&<p className="empty-search">No products match that search. Try another name.</p>}
    <p className="catalogue-note">Product prices are based on the catalogue supplied by Sparks N Scents. Moroccan Nila Soap price is a launch price and should be confirmed before orders are accepted.</p>
   </section>
   <section className="extras-section"><div className="extras-copy"><div className="eyebrow">MADE FOR GIFTING</div><h2>Little things,<br/><em>big smiles.</em></h2><p>Handmade candles and thoughtful gift hampers are also available. Get in touch for options and pricing.</p><a className="text-link" href={`https://wa.me/91${phone}?text=${encodeURIComponent('Hello! I would like to know more about your candles and gift hampers.')}`} target="_blank" rel="noreferrer">Enquire about gifts <ArrowRight size={16}/></a></div><div className="extras-tiles"><div className="extra-tile candle-tile"><span>✧</span><b>Handmade candles</b><small>Starting at ₹100</small></div><div className="extra-tile hamper-tile"><span>♡</span><b>Gift hampers</b><small>Price varies · Enquire with us</small></div></div></section>
   <section className="story-section" id="story"><div className="story-image"><img src="/products/soap-collection.png" alt="Sparks N Scents handmade soap collection"/></div><div className="story-copy"><div className="eyebrow">THE HEART BEHIND THE BRAND</div><h2>Thoughtfully made.<br/><em>Beautifully simple.</em></h2><p>At Sparks N Scents, we believe self-care can be found in the little things: a favourite soap, a lovely scent, or a thoughtful gift.</p><p>Everyday bath and body moments, made a little more special.</p><a className="text-link" href="#contact">Say hello <ArrowRight size={16}/></a></div></section>
   <section className="quote-section"><div className="quote-mark">“</div><h2>A little self-care,<br/><em>made with love.</em></h2><p>Thank you for supporting handmade.</p></section>
   <section className="contact-section" id="contact"><div><div className="eyebrow">LET'S KEEP IN TOUCH</div><h2>Need a little help?<br/><em>We're just a message away.</em></h2><p>For product questions, gift enquiries and orders, reach us on WhatsApp or Instagram.</p><p className="contact-number">WhatsApp: +91 {phone}</p></div><div className="contact-actions"><a className="primary-btn" href={`https://wa.me/91${phone}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp us</a><a className="text-link" href="https://www.instagram.com/sparksnscents/" target="_blank" rel="noreferrer"><Instagram size={16}/> Follow on Instagram</a></div></section>
  </main>
  <footer className="footer"><a className="footer-logo" href="#home"><img src="/sparks-n-scents-logo.webp" alt="Sparks N Scents"/></a><p>A little self-care, made with love.</p><div className="footer-links"><a href="#shop">Shop</a><a href="#story">Our story</a><a href="#contact">Contact</a></div><small>© {new Date().getFullYear()} Sparks N Scents. All rights reserved.</small></footer>
  {cartOpen&&<div className="drawer-backdrop" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">YOUR LITTLE TREATS</span><h2>Shopping bag ({count})</h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)} aria-label="Close bag"><X/></button></div>{cart.length===0?<div className="empty-cart"><ShoppingBag size={36}/><h3>Your bag is waiting</h3><p>Find something lovely for your next self-care moment.</p><button className="primary-btn" onClick={()=>setCartOpen(false)}>Explore products</button></div>:<><div className="cart-items">{cart.map(i=><div className="cart-item" key={i.id}>{i.image?<img src={i.image} alt=""/>:<div className="cart-lip-thumb">♡</div>}<div className="cart-item-main"><h3>{i.name}</h3><strong>₹{i.price}</strong><div className="qty"><button onClick={()=>changeQty(i.id,-1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{i.qty}</span><button onClick={()=>changeQty(i.id,1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div></div>)}</div><div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><strong>₹{total}</strong></div><p>Delivery charges and payment will be confirmed with the store.</p><button className="primary-btn full" onClick={orderOnWhatsApp}>Place order on WhatsApp <ArrowRight size={17}/></button></div></>}</aside></div>}
 </>;
}
createRoot(document.getElementById('root')).render(<App/>);
