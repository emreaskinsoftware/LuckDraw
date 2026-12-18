import React,{useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,Link,Routes,Route} from 'react-router-dom'
import {pick, list} from './draw.mjs'
import './studio.css'

const paints=['#ff693e','#f8b6ee','#ffcf4e','#8be6cc','#b3adff','#fef6d1']
function Wheel({names=[],angle=0}){
  const count=names.length>1&&names.length<=40?names.length:12
  const step=360/count
  const colors=Array.from({length:count},(_,i)=>paints[i%paints.length]+' '+step*i+'deg '+step*(i+1)+'deg').join(',')
  return <div className="wheel-box" aria-hidden="true">
    <div className="disc" style={{transform:'rotate('+angle+'deg)',background:'conic-gradient(from -'+step/2+'deg,'+colors+')'}}>
      {Array.from({length:count},(_,i)=><div key={i} className="ray" style={{transform:'rotate('+step*i+'deg)',fontSize:count>18?'10px':undefined}}>
        {names.length===count?names[i].slice(0,count>18?4:10):i%2?'✳':'★'}
      </div>)}
      <div className="hub">✦</div>
    </div><div className="pin">▼</div>
  </div>
}
function Home(){
 return <main className="poster">
   <div className="copy"><p className="cap">✳ &nbsp; ÇEKİLİŞ STÜDYOSU</p>
     <h1>Şans <i>kimden</i><br/>yana?</h1>
     <p>İsimleri ekle, çarkı çevir. Birden fazla ödülün varsa kazananları sırayla açıkla.</p>
     <div className="options"><Link to="/wheel">Çarkı çevir <b>↗</b></Link><Link to="/multi">Çoklu çekiliş <b>↗</b></Link></div>
   </div>
   <Link to="/wheel" className="illustration" aria-label="Çarklı çekilişi aç"><Wheel/><span className="sticker">LUCK<br/>DRAW!</span></Link>
 </main>
}
function Draw({multi=false}){
 const [raw,setRaw]=useState(''),[names,setNames]=useState([]),[count,setCount]=useState(1)
 const [repeat,setRepeat]=useState(false),[round,setRound]=useState(null),[winners,setWinners]=useState([])
 const [angle,setAngle]=useState(0),[error,setError]=useState(''),[busy,setBusy]=useState(false)
 const timer=useRef()
 useEffect(()=>()=>clearTimeout(timer.current),[])
 function add(text){
   const result=list(names,text,repeat)
   if(result.length===names.length){setError('Yeni bir isim yaz.');return}
   if(result.length>5000){setError('Bir çekilişte en fazla 5000 katılımcı olabilir.');return}
   setNames(result);setRaw('');setError('');setWinners([]);setAngle(0)
 }
 async function file(e){
   const f=e.target.files?.[0];e.target.value=''
   if(!f)return
   if(f.size>512000){setError('Dosya en fazla 500 KB olmalı.');return}
   setBusy(true)
   try{add(await f.text())}catch{setError('Metin dosyası okunamadı.')}finally{setBusy(false)}
 }
 function draw(){
   if(busy)return
   const pool=round?.pool??names
   const amount=multi?Number(count):1
   if(!pool.length||!Number.isInteger(amount)||amount<1||amount>names.length){
     setError('Kazanan sayısı 1 ile katılımcı sayısı arasında olmalı.');return
   }
   setError('');setBusy(true)
   const ix=pick(pool.length),winner=pool[ix]
   const start=round?winners:[]
   if(!round)setWinners([])
   if(!multi){
     const target=names.length>40||names.length===1?0:360-ix*360/names.length
     setAngle(a=>a+1440+((target-a%360+360)%360))
   }
   const ms=window.matchMedia('(prefers-reduced-motion: reduce)').matches?5:multi?1250:3240
   timer.current=setTimeout(()=>{
     const done=start.concat(winner)
     setWinners(done)
     setRound(done.length<amount?{pool:pool.filter((_,i)=>i!==ix)}:null)
     setBusy(false)
   },ms)
 }
 const locked=busy||!!round
 return <main className="drawing">
  <section className="ticket">
    <p className="cap">KATILIMCILAR &nbsp; / &nbsp; {names.length}</p>
    <h1>{multi?'Çoklu çekiliş':'Şans çarkı'}</h1>
    <fieldset disabled={locked}>
      <label htmlFor="people">Her satıra bir isim yaz</label>
      <textarea id="people" value={raw} onChange={e=>setRaw(e.target.value)} placeholder={'Örn. Deniz, Ece, Ali'} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();add(raw)}}}/>
      <div className="row"><button onClick={()=>add(raw)}>Listeye ekle +</button><label className="upload">TXT yükle<input type="file" accept=".txt" onChange={file}/></label></div>
      {multi&&<div className="settings"><label>Kazanan sayısı <input type="number" min="1" max={names.length||1} value={count} onChange={e=>setCount(e.target.value)}/></label>
      <label><input type="checkbox" checked={repeat} onChange={e=>{setRepeat(e.target.checked);if(!e.target.checked)setNames(list([],names.join('\n'),false));setWinners([])}}/> Aynı isme birden çok hak ver</label></div>}
      <div className="people">{names.map((v,i)=><button type="button" key={i} aria-label={v+' kişisini çıkar'} onClick={()=>{setNames(names.filter((_,j)=>i!==j));setWinners([]);setAngle(0)}}>{v} ×</button>)}</div>
    </fieldset>
    {error&&<p role="alert">{error}</p>}
    <button className="go" disabled={busy} onClick={draw}>{busy?'Seçiliyor…':round?'Sıradaki kazanan':multi?'Çekilişi başlat':'Çarkı çevir'} ↗</button>
    {round&&<button disabled={busy} onClick={()=>setRound(null)}>Çekilişi kapat</button>}
  </section>
  <section className="result" aria-label="Sonuç">
   {!multi&&<Wheel names={names} angle={angle}/>}
   <div className="winner" aria-live="polite">{busy&&multi?<strong className="drawing-now">✳</strong>:winners.length>0?<><p className="cap">KAZANAN{winners.length>1?'LAR':''}</p><ol>{winners.map((x,i)=><li key={i}>{x}</li>)}</ol></>:multi?<><strong>✳</strong>İsimler burada açıklanacak.</>:null}</div>
  </section>
 </main>
}
function App(){
 return <><header><Link to="/" className="word">✳ LuckDraw</Link><nav><Link to="/wheel">Çark</Link><Link to="/multi">Çoklu çekiliş</Link></nav></header>
 <Routes><Route path="/wheel" element={<Draw key="wheel"/>}/><Route path="/multi" element={<Draw key="multi" multi/>}/><Route path="*" element={<Home/>}/></Routes>
 <footer><span>✳</span> İsimler bu sekmede kalır. Sayfa yenilenince liste temizlenir.</footer></>
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
