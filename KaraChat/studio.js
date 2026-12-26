'use strict';
const by=id=>document.getElementById(id);
const names={base:'แถบเซิร์ฟเวอร์',sidebar:'แถบห้อง',chat:'พื้นหลังแชต',raised:'กล่องข้อความ',accent:'สีปุ่ม',text:'ตัวอักษร',link:'ลิงก์'};
const copy=i=>structuredClone(presets[i]);
let items=presets.map((_,i)=>copy(i)), index=0,mode='dark';
const state=()=>items[index];
const colors=()=>state().theme[mode].colors;
function luminance(hex){
 const v=hex.slice(1,7).match(/../g).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
 return v[0]*.2126+v[1]*.7152+v[2]*.0722;
}
function paint(){
 const c=colors(),style=state().theme.style,css=by('preview').style;
 for(const [k,v] of Object.entries(c))css.setProperty('--'+k,v);
 css.setProperty('--size',style.body_size+'px');css.setProperty('--radius',style.widget_radius+'px');
 by('sizeVal').value=style.body_size;by('radiusVal').value=style.widget_radius;
 const l=[c.chat,c.text].map(luminance),ratio=(Math.max(...l)+.05)/(Math.min(...l)+.05);
 by('note').style.color=ratio<4.5?'#ffbe97':'#b5edce';
 by('note').textContent='คอนทราสต์ข้อความ '+ratio.toFixed(1)+' : 1'+(ratio<4.5?' • ลองเพิ่มความต่างของสี':'');
}
function show(){
 for(const b of by('choices').children)b.setAttribute('aria-pressed',Number(b.dataset.idx)===index);
 for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',b.dataset.mode===mode);
 by('title').value=state().manifest.name;
 for(const k of Object.keys(names))by('c-'+k).value=colors()[k];
 by('size').value=state().theme.style.body_size;by('radius').value=state().theme.style.widget_radius;
 paint();
}
presets.forEach((p,i)=>{
 const b=document.createElement('button'),sample=document.createElement('i'),c=p.theme.dark.colors;
 b.dataset.idx=i;sample.style.background='linear-gradient(130deg,'+c.chat+' 15%,'+c.accent+','+c.link+')';
 b.append(sample,p.manifest.name.split(' ').pop());
 b.onclick=()=>{index=i;show()};by('choices').append(b)
});
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>{mode=b.dataset.mode;show()};
for(const [k,label] of Object.entries(names)){
 const row=document.createElement('label'),field=document.createElement('input');field.type='color';field.id='c-'+k;
 field.oninput=()=>{
  const c=colors();c[k]=field.value;
  if(k==='accent'){c.accent_text=luminance(c.accent)>.179?'#000000':'#ffffff'; c.mention_bg=c.accent+(mode==='dark'?'48':'1c')}
  if(k==='link')c.mention_text=c.link;
  paint();
 };
 row.append(label,field);by('colors').append(row);
}
by('size').oninput=e=>{state().theme.style.body_size=+e.target.value;paint()};
by('radius').oninput=e=>{state().theme.style.widget_radius=+e.target.value;paint()};
by('title').oninput=e=>state().manifest.name=e.target.value.trim();
by('reset').onclick=()=>{items[index]=copy(index);show()};
by('save').onclick=()=>{
 const pkg=structuredClone(state());
 if(!pkg.manifest.name){by('title').focus();by('note').textContent='กรุณาใส่ชื่อธีม';return}
 pkg.manifest.id='kara-'+Date.now().toString(36);
 const blob=new Blob([JSON.stringify(pkg,null,2)],{type:'application/octet-stream'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=pkg.manifest.id+'.serein-extension';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),10000);
 by('note').textContent='ส่งออกทั้งโหมดมืดและสว่างแล้ว';
};
show();
