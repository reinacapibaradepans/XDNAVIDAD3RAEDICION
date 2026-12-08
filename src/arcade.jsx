import React,{useCallback,useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowUpRight,Gamepad2,Grid2X2,ScanFace,Snowflake,Sparkles,Trophy,UserRound} from 'lucide-react';
import {games,gameMap} from './data.mjs';
import {Link,Mascot} from './ui.jsx';
import {Numbers} from './arcade/numbers.jsx';
import {Fusion} from './arcade/merges.jsx';
import {Guess} from './arcade/guess.jsx';
import './arcade/arcade.css';

const details={
  voluntario:{variant:'renoluz',icon:ScanFace,how:'Mira la foto y elige a la persona antes de que termine el tiempo. El retrato se aclara poco a poco, y acertar pronto da más puntos.'},
  '2048':{variant:'capa',icon:Grid2X2,how:'Usa las flechas o desliza en el tablero. Dos números iguales al tocarse forman el doble. Si cambias de idea, puedes deshacer tu último movimiento.'},
  fusion:{variant:'arbol',icon:Sparkles,how:'Apunta con el dedo o las flechas y suelta con un toque o con Espacio. Junta pares iguales. La partida termina cuando los adornos se quedan por encima de la línea.'},
};
const readRecord=id=>{try{return Number(localStorage.getItem('record:'+id))||0;}catch{return 0;}};

function GameRoom({id,state,ask,openProfile,notify,inline=false}){
  const [serial,setSerial]=useState(0),[local,setLocal]=useState(()=>readRecord(id));
  const attempt=useRef(null);
  const [saved,setSaved]=useState('');
  const profile=state.profile.id;
  const best=Math.max(local,state.profile.records[id]??0);
  const game=gameMap[id];
  const art=details[id];

  const onScore=useCallback(score=>{
    if(score<=readRecord(id))return;
    try{localStorage.setItem('record:'+id,String(score));}catch{}
    setLocal(current=>Math.max(current,score));
  },[id]);
  const onBegin=useCallback(()=>{
    if(!attempt.current&&profile)attempt.current={request:ask({action:'gameStart',game:id},true),submitted:false};
  },[ask,id,profile]);
  useEffect(()=>{if(id!=='voluntario')onBegin();},[onBegin,id,serial]);
  function onFinish(score){
    onScore(score);
    const round=attempt.current;
    if(!round||round.submitted||score<=0)return;
    round.submitted=true;
    void round.request.then(ticket=>{
      if(!ticket?.ticket)return;
      return ask({action:'gameFinish',ticket:ticket.ticket,score},true).then(result=>{
        if(result){setSaved('Puntuación guardada en tu pasaporte.');notify('Puntuación guardada.');}
      });
    });
  }
  function restart(score){
    onFinish(score);
    attempt.current=null;
    setSaved('');
    setSerial(value=>value+1);
  }

  return <section id={inline?'game-'+id:'main'} className={'arcade-room arcade-room-'+id+(inline?' arcade-inline':'')}>
    <div className="wrap">
      <header className="arcade-room-heading">
        {!inline&&<Link to="arcade" className="back-link"><ArrowLeft size={17}/> Volver al Arcade</Link>}
        <h1>{game[1]}</h1><p>{game[2]}</p>
      </header>
      <div className="arcade-room-layout">
        <section className="arcade-panel" aria-label={'Partida · '+game[1]}>
          {id==='2048'?<Numbers key={serial} best={best} onScore={onScore} onFinish={onFinish} restart={restart}/>:
            id==='fusion'?<Fusion key={serial} settings={state.settings} best={best} onScore={onScore} onFinish={onFinish} restart={restart}/>:
            <Guess key={serial} state={state} openProfile={openProfile} onBegin={onBegin} onScore={onScore} onFinish={onFinish} restart={restart}/>}
          {saved&&<p className="arcade-saved" role="status">{saved}</p>}
        </section>
        <aside className="arcade-guide">
          <div className="arcade-guide-art">{id==='voluntario'?<img src="/assets/official/cendii-detective.webp" alt="CENDII detective"/>:<Mascot settings={state.settings} variant={art.variant}/>}<Snowflake size={25}/><Sparkles size={28}/></div>
          <div><h2>Cómo jugar</h2><p>{art.how}</p>
            {id==='voluntario'&&<p className="guide-record"><Trophy size={17}/> Récord con el equipo <b>{best}</b></p>}
            {!profile&&id!=='voluntario'&&<button className="btn btn-outline" onClick={()=>openProfile(true)}><UserRound size={16}/> Jugar con mi pasaporte</button>}
          </div>
        </aside>
      </div>
    </div>
  </section>;
}

function CardArt({id,settings}){
  if(id==='2048')return <div className="arcade-card-number-art" aria-hidden="true"><span>2</span><span>4</span><span>8</span><span>16</span></div>;
  if(id==='fusion')return <div className="arcade-card-fusion-art" aria-hidden="true"><img src="/assets/stickers/gift.webp" alt=""/><Mascot settings={settings} variant="arbol"/><img src="/assets/stickers/crystal.webp" alt=""/></div>;
  return <div className="arcade-card-guess-art" aria-hidden="true"><div><Mascot settings={settings} variant="reno"/></div><div><span>?</span></div></div>;
}

export function Arcade(props){
  const {sub,state}=props;
  if(sub&&Object.hasOwn(gameMap,sub))return <GameRoom key={sub} id={sub} {...props}/>;
  return <main id="main" className="arcade-world">
    <div className="arcade-flakes" aria-hidden="true">{Array.from({length:65},(_,i)=><i key={i} style={{left:(i*73.31)%100+'%',animationDelay:-(i*1.31)%13+'s',animationDuration:9+i%9+'s',width:2+i%4,height:2+i%4}}/>)}</div>
    <header className="arcade-welcome wrap"><div><span className="arcade-kicker"><Gamepad2 size={17}/> CENDIIWISH 2026</span><h1>CENDII <em>Arcade</em></h1><p>Tres desafíos, una noche de magia. ¡Elige tu récord!</p><Link to="recorrido" className="arcade-back">✦ Volver a la estrella</Link></div><img src="/assets/scene/gamer.webp" alt="CENDII gamer"/></header>
    <div className="arcade-live-grid wrap">{games.map(([id])=><GameRoom key={id} id={id} {...props} inline/>)}</div>
  </main>;
}
