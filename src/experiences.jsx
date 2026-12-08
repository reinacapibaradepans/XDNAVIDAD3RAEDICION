import React,{useState,useEffect,useRef} from 'react';
import {Sparkles,Moon,RotateCcw,Download,Stars} from 'lucide-react';
import {Panel,exportCard} from './ui.jsx';
import {tarot,fortune,signs,signIcons} from './data.mjs';
import {diagoTarot,diagoReplies,diagoHoroscope} from './diago.mjs';
import {shuffle} from './puzzles.mjs';
export {Customize} from './photo.jsx';

const labels=['Tu energía actual','Lo que viene','Consejo del oráculo'];
const tarotArt=['estrella','diago-estrella','campana','luz','diago-luna','campana','camino','corona','campana','luz','luz','corona','estrella','campana','camino','estrella','corona','luz','camino','luna','luna','diago-loco','diago-mago','diago-ahorcado','diago-emperador','corona'];

function Tarot({earn}){
  const [draw,setDraw]=useState([]),[shuffling,setShuffling]=useState(false),[serial,setSerial]=useState(0);
  const timer=useRef(null);
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  function read(){if(shuffling)return;setDraw([]);setShuffling(true);setSerial(v=>v+1);timer.current=setTimeout(()=>{setDraw(shuffle(tarot.map((card,index)=>({card:[...card.slice(0,2),...diagoTarot[index]],art:tarotArt[index]}))).slice(0,3));setShuffling(false);earn('tarot');},matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='off'?0:1450);}
  return <div className="oracle-altar tarot"><h3>Tarot de tres cartas</h3><p>Diago baraja y revela tu destino.</p><div className={'magic-deck '+(shuffling?'shuffling':'')} key={serial} aria-hidden="true">{!draw.length&&Array.from({length:7},(_,i)=><img key={i} style={{'--i':i}} src="/assets/tarot/reverso.webp" alt=""/>)}</div>
    <img className={"tarot-diago "+(shuffling?"casting":"")} src="/assets/scene/wizard.webp" alt=""/><div className="magic-reading" aria-live="polite">{labels.map((label,i)=><article key={label} className="magic-reading-slot"><span>{label}</span><img className={draw[i]?'magic-revealed':''} style={{animationDelay:i*.18+'s'}} src={draw[i]?'/assets/tarot/'+draw[i].art+'.webp':'/assets/tarot/reverso.webp'} alt={draw[i]?.card[0]||'Carta boca abajo'}/>{draw[i]&&<><h4>{draw[i].card[0]}</h4><p>{draw[i].card[i+2]}</p></>}</article>)}</div>
    <button className="btn btn-gold" disabled={shuffling} onClick={read}><RotateCcw size={16}/>{shuffling?'Diago está barajando…':draw.length?'Nueva lectura':'Barajar y revelar'}</button>{draw.length>0&&<button className="btn btn-outline" onClick={()=>exportCard('Mi lectura navideña',draw.map((d,i)=>d.card[0]+' · '+d.card[i+2]))}><Download size={16}/> Guardar lectura</button>}
  </div>;
}

function Horoscope({earn}){
  const [sign,setSign]=useState(-1);
  const localDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Lima',dateStyle:'short'}).format(new Date());
  const day=Number(localDay.replaceAll('-',''));
  const n=(day*17+sign*13)%997;
  const details=[
    ['Energía del día',['Curiosidad','Calma','Entusiasmo','Creatividad'][n%4]],
    ['Color de la suerte',['Azul glaciar','Dorado','Verde pino','Rojo cereza','Lavanda'][n%5]],
    ['Música',['Pop festivo','Jazz alegre','Cumbia para bailar','Electropop','Villancicos acústicos','Indie'][n%6]],
    ['Número de la suerte',1+n%87],
  ];
  return <div className="panel">
    <h3>Horóscopo de hoy</h3><p>Elige tu signo. El mensaje cambia cada día en horario de Lima.</p>
    <div className="zodiac">{signs.map((name,i)=><button type="button" aria-pressed={i===sign} className="btn btn-outline" key={name} onClick={()=>{setSign(i);earn('horoscopo');}}><b aria-hidden="true">{signIcons[i]}</b>{name}</button>)}</div>
    {sign>=0&&<section className="horoscope-reading" aria-live="polite"><h4>{signIcons[sign]} {signs[sign]}</h4><p>{diagoHoroscope[n%diagoHoroscope.length]}</p>
      <dl className="horoscope-result">{details.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>}
  </div>;
}

const replies=['La bola dice que sí, cuando termine su chocolatada.','La señal es clara. Que alguien prepare el panetón.','Tal vez. Consulta también con tu grupo.','Tómate un minuto para pensar. Si aún te da curiosidad, haz el primer intento.','Solo si llevas galletas.','Las estrellas se declaran indecisas.','Hay una pista en la última cosa que te hizo reír.'];
function Crystal({earn}){
  const [question,setQuestion]=useState(''),[reply,setReply]=useState(''),[asked,setAsked]=useState('');
  function consult(event){
    event.preventDefault();
    const clean=question.trim();
    if(!clean)return;
    const available=diagoReplies(clean).filter(value=>value!==reply);
    setAsked(clean);setReply(available[Math.floor(Math.random()*available.length)]);earn('cristal');
  }
  return <form className="panel stack-form crystal-consult" onSubmit={consult}>
    <h3>Bola de cristal</h3><label>Tu pregunta<input value={question} onChange={e=>setQuestion(e.target.value)} required maxLength={140} placeholder="¿Qué quieres preguntarle al oráculo?"/></label>
    <button className="crystal-sphere" aria-label="Consultar la bola" disabled={!question.trim()}><img src="/assets/scene/ball.webp" alt=""/></button>
    <button className="btn btn-gold" disabled={!question.trim()}>Consultar</button>
    {reply&&<div key={reply} className="crystal-answer" role="status"><small>{asked}</small><p>{reply}</p></div>}
  </form>;
}

export function Oracle({earn}){
  return <Panel title="El Oráculo de Diago" kicker="La cabaña de las estrellas" description="Tarot, horóscopo y bola de cristal." theme="oracle">
    <div className="oracle-universe"><img className="oracle-mascot" src="/assets/scene/wizard.webp" alt="Diago"/><div className="oracle-tarot"><Tarot earn={earn}/></div><div className="oracle-right"><Crystal earn={earn}/><Horoscope earn={earn}/></div></div><p className="oracle-note">Lecturas ficticias para entretenimiento.</p>
  </Panel>;
}
