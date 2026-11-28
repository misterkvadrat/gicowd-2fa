'use strict';
(()=>{
const $=id=>document.getElementById(id);let lang='ru';try{lang=localStorage.getItem('gicowd-lang')==='en'?'en':'ru'}catch{};const tr=(ru,en)=>lang==='ru'?ru:en;
function labels(){document.documentElement.lang=lang;document.querySelectorAll('[data-'+lang+']').forEach(e=>e.textContent=e.dataset[lang]);$('lang').textContent=tr('EN','RU');if($('search')){$('search').placeholder=tr('Поиск','Search');$('search').setAttribute('aria-label',tr('Поиск инструментов','Search tools'))}} $('lang').onclick=()=>{lang=lang==='ru'?'en':'ru';try{localStorage.setItem('gicowd-lang',lang)}catch{};labels();status();err();};labels();
function status(msg=''){const el=$('status');if(el){el.textContent=msg;el.hidden=!msg}}
function err(msg=''){const el=$('error');if(el){el.textContent=msg;el.hidden=!msg}}
async function copy(value){if(!value)return;try{await navigator.clipboard.writeText(value);status(tr('Скопировано','Copied'))}catch{status(tr('Скопируй вручную','Copy manually'))}}
if($('search')){$('search').oninput=()=>{const q=$('search').value.trim().toLowerCase();let n=0;document.querySelectorAll('.tool-group').forEach(g=>{let count=0;g.querySelectorAll('.tool-link').forEach(a=>{a.hidden=!a.dataset.search.toLowerCase().includes(q);if(!a.hidden)count++});g.hidden=!count;n+=count});$('no-results').hidden=!!n}}
const tool=document.querySelector('[data-tool]')?.dataset.tool;
if(tool==='qr'){
 let timer=0;const input=$('payload'),canvas=$('qr');
 function draw(){err();$('result').hidden=true;const value=input.value;if(!value)return;try{const bytes=new TextEncoder().encode(value);if(bytes.length>1000)throw Error('long');const q=new QRCode(-1,QRErrorCorrectLevel.M);q.addData(String.fromCharCode(...bytes));q.make();const n=q.getModuleCount(),scale=Math.max(4,Math.floor(960/(n+8)));canvas.width=canvas.height=(n+8)*scale;const c=canvas.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,canvas.width,canvas.height);c.fillStyle='#000';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))c.fillRect((x+4)*scale,(y+4)*scale,scale,scale);$('result').hidden=false}catch{err(tr('Слишком длинный текст или ошибка QR. До 1000 байт.','Text too long or QR error. Up to 1000 bytes.'))}}
 input.addEventListener('input',()=>{clearTimeout(timer);$('result').hidden=true;timer=setTimeout(draw,140)});
 $('download').onclick=()=>{if($('result').hidden)return;canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='gicowd-qr.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},'image/png')};
 window.addEventListener('pagehide',()=>{clearTimeout(timer);input.value='';canvas.width=1;$('result').hidden=true});
}
if(tool==='password'){
 const groups=[['upper','ABCDEFGHIJKLMNOPQRSTUVWXYZ'],['lower','abcdefghijklmnopqrstuvwxyz'],['digits','0123456789'],['symbols','!@#$%^&*()-_=+[]{};:,.?']];
 function random(n){const b=new Uint32Array(1),limit=2**32-(2**32%n);do{crypto.getRandomValues(b)}while(b[0]>=limit);return b[0]%n}
 function generate(){status();err();const len=Number($('length').value);$('length-value').value=len;const sets=groups.filter(([id])=>$(id).checked).map(([,s])=>s);if(!sets.length){$('value').textContent='';$('copy').disabled=true;err(tr('Выбери хотя бы один набор символов.','Select at least one character set.'));return}try{const chars=sets.join(''),out=sets.map(s=>s[random(s.length)]);while(out.length<len)out.push(chars[random(chars.length)]);for(let i=out.length-1;i>0;i--){const j=random(i+1);[out[i],out[j]]=[out[j],out[i]]}$('value').textContent=out.join('');$('copy').disabled=false}catch{$('value').textContent='';$('copy').disabled=true;err(tr('Генерация недоступна.','Generation unavailable.'))}}
 $('length').oninput=generate;const lengthInput=$('length-value');lengthInput.oninput=()=>{const n=lengthInput.valueAsNumber;if(Number.isInteger(n)&&n>=8&&n<=64){$('length').value=n;generate()}};lengthInput.onchange=()=>{const n=lengthInput.valueAsNumber;$('length').value=Number.isFinite(n)?Math.max(8,Math.min(64,Math.round(n))):$('length').value;generate()};groups.forEach(([id])=>$(id).onchange=generate);$('generate').onclick=generate;$('copy').onclick=()=>copy($('value').textContent);generate();window.addEventListener('pagehide',()=>$('value').textContent='');window.addEventListener('pageshow',e=>{if(e.persisted)generate()});
}
if(tool==='uuid'){function generate(){status();$('value').textContent=crypto.randomUUID()}$('generate').onclick=generate;$('copy').onclick=()=>copy($('value').textContent);generate()}
})();
