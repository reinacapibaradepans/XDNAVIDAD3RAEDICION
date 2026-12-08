import React,{useEffect,useRef,useState} from 'react';
import {Camera,Download,Shirt,X} from 'lucide-react';
import {Empty,Panel} from './ui.jsx';
import {mascot,wardrobe} from './data.mjs';
import {loadImage} from './upload.mjs';
import {officialAssets} from './official.mjs';

const attire=['Santa','Árbol','Reno','Capa','Corona'];
const colors=['#172e60','#69354d','#244d43','#3e295c'];
const initialCrop={zoom:1,x:50,y:50};
async function decoded(src){
  const img=new Image();
  if(!src.startsWith('data:'))img.crossOrigin='anonymous';
  img.src=src;
  await img.decode();
  return img;
}

const studioTemplates=[['dress','Vestido de gala',.51,.188,.125,.095],['suit-1','Traje elegante',.49,.222,.15,.09],['suit-2','Esmoquin',.5,.177,.108,.078],['blazer','Blazer',.49,.175,.12,.087],['duo-casual','Abrazo casual',0.66615,0.28958,0.18698,0.14708],['duo-oso','Abrigo de osito',0.30625,0.37792,0.17708,0.13792],['duo-gala','Gala con CENDII',0.70260,0.35458,0.16198,0.12875],['duo-explorador','Exploradores',0.69792,0.38000,0.15937,0.12000]];
function paintPhotoCard(canvas,dog,photo,cfg,room,body){
 const ctx=canvas.getContext('2d'),{width:w,height:h}=canvas;
 ctx.fillStyle='#653b59';ctx.fillRect(0,0,w,h);
 if(room){const z=Math.max(w/room.width,h/room.height);ctx.drawImage(room,(w-room.width*z)/2,(h-room.height*z)/2,room.width*z,room.height*z);}
 ctx.fillStyle='#30122d22';ctx.fillRect(0,0,w,h);ctx.textAlign='center';ctx.shadowColor='#4a1b35';ctx.shadowBlur=9;ctx.fillStyle='#fff3cf';ctx.font='bold 34px Georgia';ctx.fillText('✦ CENDIIWISH 2026 ✦',w/2,55);ctx.shadowBlur=0;
 const duo=cfg.template>=4; if(dog&&!duo){const z=Math.min(330/dog.width,540/dog.height);ctx.drawImage(dog,350-dog.width*z/2,650-dog.height*z,dog.width*z,dog.height*z);}
 if(body){const z=Math.min((duo?700:370)/body.width,580/body.height),bw=body.width*z,bh=body.height*z,bx=(duo?480:595)-bw/2,by=650-bh;if(!duo)ctx.drawImage(body,bx,by,bw,bh);if(photo){const [, ,fx,fy,rx,ry]=studioTemplates[cfg.template];const x=bx+bw*fx,y=by+bh*fy,rw=bw*rx*(duo?1.08:1),rh=bh*ry*(duo?1.08:1);ctx.save();ctx.beginPath();if(duo)ctx.rect(x-rw,y-rh,rw*2,rh*2);else ctx.ellipse(x,y,rw,rh,0,0,Math.PI*2);ctx.clip();const scale=Math.max(rw*2/photo.width,rh*2/photo.height)*cfg.zoom,pw=photo.width*scale,ph=photo.height*scale;ctx.drawImage(photo,x-rw-(pw-2*rw)*cfg.x/100,y-rh-(ph-2*rh)*cfg.y/100,pw,ph);ctx.restore();}if(duo)ctx.drawImage(body,bx,by,bw,bh);}
 if(cfg.snow){for(let i=0;i<45;i++){ctx.fillStyle='#fff9dfaa';ctx.beginPath();ctx.arc(25+i*123%910,35+i*191%650,1+i%3,0,Math.PI*2);ctx.fill();}}
 ctx.strokeStyle='#ffe4af';ctx.lineWidth=3;ctx.strokeRect(15,15,w-30,h-30);ctx.font='bold 21px Georgia';ctx.fillStyle='#fff3df';ctx.fillText('Una Navidad, mil historias.',w/2,690);
}

export function Customize({state,earn}){
  const [variant,setVariant]=useState('santa'),[background,setBackground]=useState(0),[snow,setSnow]=useState(true);
  const [template,setTemplate]=useState(4),[room,setRoom]=useState(null),[body,setBody]=useState(null);
  useEffect(()=>{let live=true;decoded('/assets/scene/'+(['photo-room','oracle-room','art-room','awards-room'][background]||'photo-room')+'.webp').then(im=>{if(live)setRoom(im)}).catch(()=>{});return()=>{live=false}},[background]);
  useEffect(()=>{let live=true;decoded('/assets/scene/'+studioTemplates[template][0]+'.webp').then(im=>{if(live)setBody(im)}).catch(()=>{});return()=>{live=false}},[template]);
  const [photo,setPhoto]=useState(null),[filename,setFilename]=useState(''),[crop,setCrop]=useState(initialCrop);
  const [dog,setDog]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  const canvas=useRef(null),input=useRef(null);
  const available=mascot.filter(key=>state.settings?.mascots?.[key]);
  const selected=available.includes(variant)?variant:available[0];
  const source=state.settings?.mascots?.[selected];
  useEffect(()=>{
    let active=true;
    setDog(null);
    if(source)decoded(source).catch(()=>decoded(officialAssets.mascots[selected])).then(image=>{if(active)setDog(image);}).catch(()=>{});
    return()=>{active=false;};
  },[source,selected]);
  useEffect(()=>{
    if(canvas.current)paintPhotoCard(canvas.current,dog,photo,{background:colors[background],snow,template,...crop},room,body);
  },[dog,photo,background,snow,crop,template,room,body]);

  async function upload(event){
    if(!event.target.files[0])return;
    const file=event.target.files[0];
    setError('');setBusy(true);
    try{
      setPhoto(await decoded(await loadImage(file,10000000)));
      setFilename(file.name);setCrop(initialCrop);
    }catch{
      setError('No se pudo abrir la foto. Usa JPG, PNG o WebP de hasta 10 MB.');
      if(input.current)input.current.value='';
    }finally{setBusy(false);}
  }
  function removePhoto(){setPhoto(null);setFilename('');setCrop(initialCrop);setError('');if(input.current)input.current.value='';}
  function download(){
    const link=document.createElement('a');
    canvas.current.classList.remove('studio-flash');void canvas.current.offsetWidth;canvas.current.classList.add('studio-flash');link.href=canvas.current.toDataURL('image/png');link.download='foto-con-cendii.png';link.click();earn('personalizar');
  }
  return <Panel title="Foto con CENDII" kicker="Taller de postales" description="Elige tu personaje, coloca tu rostro y posa junto a CENDII.">
    {!selected?<Empty icon={Shirt} title="El taller está en preparación">Los atuendos deben estar disponibles para crear tu postal.</Empty>:<div className="studio-layout cendii-photo"><img className="studio-photographer" src="/assets/scene/photo-guide.webp" alt="CENDII fotógrafo"/>
      <div className="photo-preview"><canvas width="960" height="720" ref={canvas} aria-label="Vista previa de la postal con CENDII"/><small>Tu foto se procesa en tu dispositivo.</small></div>
      <div className="studio-tools stack-form"><h3>Elige tu look</h3><div className="studio-looks">{studioTemplates.map(([id,label],i)=><button key={id} type="button" aria-pressed={template===i} onClick={()=>setTemplate(i)}><img src={"/assets/scene/"+id+".webp"} alt=""/><span>{label}</span></button>)}</div>
        <label>Tu foto<input type="file" ref={input} accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={upload}/></label>
        {error&&<p className="alert" role="alert">{error}</p>}
        {photo&&<>
          <div className="photo-file"><Camera size={16}/><span title={filename}>{filename}</span><button className="icon-btn" type="button" onClick={removePhoto} aria-label="Quitar foto"><X size={17}/></button></div>
          <fieldset className="photo-adjust"><legend>Ajustar el recorte</legend>
            {[['zoom','Acercar',1,3,.05],['x','Mover a los lados',0,100,1],['y','Mover arriba y abajo',0,100,1]].map(([key,label,min,max,step])=><label key={key}>{label}<input type="range" min={min} max={max} step={step} value={crop[key]} onChange={e=>setCrop({...crop,[key]:+e.target.value})}/></label>)}
          </fieldset>
        </>}
        <div className="photo-options">
          <label hidden={template>=4}>Atuendo<select value={selected} onChange={e=>setVariant(e.target.value)}>{available.map(v=><option value={v} key={v}>{attire[mascot.indexOf(v)]}</option>)}</select></label>
          <label>Fondo<select value={background} onChange={e=>setBackground(+e.target.value)}>{["Estudio rosa","Noche mística","Taller artístico","Gala dorada"].map((v,i)=><option value={i} key={v}>{v}</option>)}</select></label>
        </div>
        <label><input type="checkbox" checked={snow} onChange={e=>setSnow(e.target.checked)}/> Copos y estrellas</label>
        <button className="btn btn-navy" onClick={download} disabled={!dog||!body||!room||!photo||busy}><Download size={17}/> Descargar postal</button>
      </div>
    </div>}
  </Panel>;
}
