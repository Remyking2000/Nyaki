import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const businesses = [
  {name:'Laces N Heels', category:'Fashion & footwear', image:'fashion', alt:'Footwear styled for the fashion collection', description:'For the love of a good pair.', detail:'Laces N Heels is the fashion side of our family. Its name brings together two different moods, from the ease of laces to the occasion of a heel.'},
  {name:'Remy Events', category:'Event logistics', image:'events', alt:'A table dressed for a celebration', description:'The work behind the celebration.', detail:'Remy Events looks after event logistics. While guests see a gathering come together, this side of the family focuses on the practical details behind the scenes.'},
  {name:'Wholesale & Supply', category:'Everyday essentials', image:'supply', alt:'An arrangement of everyday commodities', description:'Simple goods for everyday needs.', detail:'Nyika also wholesales and supplies everyday commodities. It is the practical side of our family business, built around the simple goods people need regularly.'}
];
const slides = [{image:'coast', title:'The coastal spirit', alt:'A dhow on sunlit coastal waters'}, ...businesses.map(b=>({...b,title:b.name}))];
function Chevron({back=false}) {return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" style={{transform:back?'rotate(180deg)':undefined}}><path d="m9 5 7 7-7 7"/></svg>}
function Compass(){return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/></svg>}
function Waves(){return <svg aria-hidden="true" width="42" height="18" viewBox="0 0 42 18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M1 6q5-6 10 0t10 0t10 0t10 0M1 12q5-6 10 0t10 0t10 0t10 0"/></svg>}
function Wordmark(){return <span className="wordmark"><img src="/images/nyika-mark.png" alt=""/>Nyika<span>.</span></span>}
function App(){
  const [slide,setSlide]=useState(0), [selected,setSelected]=useState(null), [menu,setMenu]=useState(false);
  const dialog=useRef(null);
  useEffect(()=>{if(selected!==null){dialog.current.showModal();document.body.classList.add('locked')}return ()=>document.body.classList.remove('locked')},[selected]);
  const move=(amount)=>setSlide(i=>(i+amount+slides.length)%slides.length);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="nav-inner"><a aria-label="Nyika home" href="#home"><Wordmark/></a>
    <nav aria-label="Main navigation" className={menu?'open':''} onClick={()=>setMenu(false)}><a href="#businesses">Our businesses</a><a href="#story">Our story</a></nav>
    <a className="nav-cta" href="#businesses"><Compass/>Explore Nyika</a><button className="menu" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>{menu?'Close':'Menu'}</button></div></header>
    <main id="main"><section className="hero" id="home"><div className="hero-copy"><div className="eyebrow light"><span className="dash"/>A family company</div>
    <h1>One family.<br/><em>Many paths.</em></h1><p>From shoes to celebrations to everyday supplies, welcome to the world of Nyika.</p>
    <div className="hero-actions"><a className="primary" href="#businesses">Meet our businesses</a><a className="story-link" href="#story">Our story</a></div>
    </div><div className="gallery" aria-roledescription="carousel" aria-label="Explore Nyika in pictures"><img key={slide} src={'/images/'+slides[slide].image+'.webp'} alt={slides[slide].alt}/><div className="gallery-bottom"><div aria-live="polite"><small>Nyika postcards</small><strong>{slides[slide].title}</strong></div><div className="arrows"><button aria-label="Previous postcard" onClick={()=>move(-1)}><Chevron back/></button><button aria-label="Next postcard" onClick={()=>move(1)}><Chevron/></button></div></div></div></section>
    <section className="businesses wrap" id="businesses"><div className="eyebrow"><Waves/>Our businesses</div><div className="section-head"><h2>The Nyika family<span>.</span></h2><p>Three ventures, each with a character of its own.</p></div>
    <div className="grid">{businesses.map((b,i)=><button className="card" onClick={()=>setSelected(i)} key={b.name}><div className="card-image"><img loading="lazy" src={'/images/'+b.image+'.webp'} alt={b.alt}/><span>{b.category}</span></div><div className="card-body"><div><h3>{b.name}</h3><p>{b.description}</p></div><span className="plus" aria-hidden="true">+</span></div></button>)}</div></section>
    <section id="story" className="story"><div className="wrap story-inner"><div><div className="eyebrow"><Waves/>Our story</div><h2>It runs in<br/><em>the family.</em></h2></div><p>Nyika is our family company. Some of us are drawn to fashion. Others love the work of bringing an event together. And sometimes, business is as simple as getting everyday goods to the people who need them. Nyika gives all three a home.</p></div></section></main>
    <footer className="wrap"><a href="#home" aria-label="Nyika home"><Wordmark/></a><span>A family company</span><a href="#home">Back to top</a></footer>
    <dialog aria-labelledby="business-title" ref={dialog} onClose={()=>setSelected(null)} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>{selected!==null&&<article><div className="modal-image"><img src={'/images/'+businesses[selected].image+'.webp'} alt={businesses[selected].alt}/><button autoFocus className="close" aria-label="Close business details" onClick={()=>dialog.current.close()}>×</button></div><div className="modal-copy"><div className="eyebrow">{businesses[selected].category}</div><h2 id="business-title">{businesses[selected].name}</h2><p>{businesses[selected].detail}</p><button className="browse" onClick={()=>setSelected((selected+1)%businesses.length)}>Next business <Chevron/></button></div></article>}</dialog>
  </>
}
createRoot(document.getElementById('root')).render(<App/>);
