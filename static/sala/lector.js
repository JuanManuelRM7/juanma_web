'use strict';
const el=s=>document.querySelector(s);
const horaLocal=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'});
const fechaLarga=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Rome',dateStyle:'long'});
const unpack=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
let url,request=0;
function closeCard(){
  request++;
  if(url)URL.revokeObjectURL(url);
  const a=el('audio');a.pause();a.removeAttribute('src');a.load();a.hidden=true;
  el('#pistas').replaceChildren();el('#mas').onclick=null;
  for(const s of ['#plan','#titulo','#error','#fecha'])el(s).textContent='';
  el('#espera').hidden=true;
  el('#num').textContent='2027';el('#juego').hidden=true;el('#entrada').hidden=false;
  el('#clave').value='';
}
async function openCard(input){
  closeCard();
  const turn=request;
  try{
    const match=/^([1-6])\.([\w-]{43})$/.exec(input.trim().split('#').pop());
    if(!match)throw Error();
    const [,id,k]=match;
    const key=await crypto.subtle.importKey('raw',unpack(k),'AES-GCM',false,['decrypt']);
    const res=await fetch('./'+id+'.bin',{cache:'no-store',credentials:'omit'});
    if(!res.ok)throw Error();
    const buf=new Uint8Array(await res.arrayBuffer());
    const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},key,buf.slice(12));
    const data=JSON.parse(new TextDecoder().decode(raw));
    if(turn!==request || String(data.id)!==id)return;
    const ahora=Date.parse(res.headers.get('Date'));
    if(!Number.isFinite(ahora)||!/^2027-\d\d-\d\d$/.test(data.desde)){
      el('#error').textContent='No he podido comprobar la fecha. Vuelve a escanear el vale en un momento.';
      return;
    }
    if(horaLocal.format(ahora)<data.desde){
      el('#fecha').textContent=fechaLarga.format(new Date(data.desde));
      el('#entrada').hidden=true;el('#espera').hidden=false;
      return;
    }
    const list=[data.first,data.second,data.third];
    function more(){
      const p=document.createElement('p');p.textContent=list.shift();el('#pistas').append(p);
      el('#mas').hidden=!list.length;
    }
    el('#mas').onclick=more;more();
    el('#num').textContent=data.desde.split('-').reverse().join('/');
    el('#titulo').textContent=data.title;el('#plan').textContent=data.desc;
    if(data.clip){
      url=URL.createObjectURL(new Blob([unpack(data.clip)],{type:'audio/mpeg'}));
      el('audio').src=url;el('audio').hidden=false;
    }
    el('#entrada').hidden=true;el('#juego').hidden=false;
  }catch{if(turn===request)el('#error').textContent='No he podido abrir la entrada. Revisa la clave o vuelve a escanear el vale.'}
}
function scan(){
 const k=location.hash.slice(1);
 if(k){history.replaceState(null,'',location.pathname);openCard(k)}
}
el('#fin').onclick=closeCard;
el('#volver').onclick=closeCard;
el('form').onsubmit=e=>{e.preventDefault();openCard(el('#clave').value)};
addEventListener('hashchange',scan);addEventListener('pagehide',closeCard);scan();
