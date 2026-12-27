// Generate Windows icon resources and portable themes from the native palette table.
// Run from any directory with node tools/karachat-assets.cjs.
const fs=require('node:fs'), path=require('node:path'), {deflateSync,crc32}=require('node:zlib');
const assert=require('node:assert/strict');
process.chdir(path.resolve(__dirname,'..'));
const out='packaging/windows/';
const u32=n=>{const b=Buffer.alloc(4); b.writeUInt32BE(n);return b};
function chunk(label,data){
 const b=Buffer.concat([Buffer.from(label),data]);return Buffer.concat([u32(data.length),b,u32(crc32(b))]);
}
function distance(x,y,ax,ay,bx,by){
 const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));
 return Math.hypot(x-ax-t*dx,y-ay-t*dy);
}
function icon(n){
 const bytes=Buffer.alloc((n*4+1)*n);
 for(let j=0;j<n;j++) for(let i=0;i<n;i++){
  let r=0,g=0,b=0,a=0;
  for(let v=0;v<4;v++)for(let u=0;u<4;u++){
   const x=(i+(u+.5)/4)/n,y=(j+(v+.5)/4)/n;
   if((Math.abs(x-.5)/.49)**4+(Math.abs(y-.5)/.49)**4>1)continue;
   const k=(x>.28 && x<.39 && y>.24 && y<.76) || (y>.24 && y<.34 && x>.33 && x<.49) || (y>.66 && y<.76 && x>.33 && x<.49) || (x>=.48 && Math.abs(Math.hypot(x-.48,y-.50)-.21)<.05);
   const t=.34*x+.66*y;
   let rgb=[24+65*t,130-86*t,155+33*t];
   if(k)rgb=[255,251,255];
   if(Math.hypot(x-.49,y-.50)<.049)rgb=[128,255,222];
   r+=rgb[0];g+=rgb[1];b+=rgb[2];a++;
  }
  const o=j*(n*4+1)+1+4*i;
  if(a)bytes.set([r/a,g/a,b/a,Math.round(a*255/16)],o);
 }
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([u32(n),u32(n),Buffer.from([8,6,0,0,0])])),chunk('IDAT',deflateSync(bytes)),chunk('IEND',Buffer.alloc(0))])
}
const sizes=[16,24,32,48,64,128,256],images=sizes.map(icon);
const header=Buffer.alloc(6+sizes.length*16);
header.writeUInt16LE(1,2);header.writeUInt16LE(sizes.length,4);
let offset=header.length;
images.forEach((b,i)=>{
 const at=6+16*i;
 header[at]=header[at+1]=sizes[i]%256;header.writeUInt16LE(1,at+4);header.writeUInt16LE(32,at+6);
 header.writeUInt32LE(b.length,at+8);header.writeUInt32LE(offset,at+12);offset+=b.length;
});
fs.writeFileSync(out+'KaraChat.ico',Buffer.concat([header,...images]));
fs.writeFileSync(out+'karachat.png',images.at(-1));
const code=fs.readFileSync('crates/ui/src/design.rs','utf8');
const hex=s=>s.replace('0x','#');
const fields='base sidebar chat raised hover selected border'.split(' ');
function contrast(a,b){
 const L=s=>s.slice(1).match(/../g).map(h=>parseInt(h,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((t,v,i)=>t+v*[.2126,.7152,.0722][i],.05);
 return Math.max(L(a),L(b))/Math.min(L(a),L(b));
}
const presets=[];
for(const name of ['Iris','Lagoon','Camellia']){
 const spec=code.split('const '+name.toUpperCase()+': KaraPalette = KaraPalette {')[1].split('};')[0].replace('DEFAULT_PRIMARY_RGB',code.match(/DEFAULT_PRIMARY_RGB: u32 = (0x\w+)/)[1]);
 const [ink,tint]=[...spec.matchAll(/(?:ink|tint): (0x\w+)/g)].map(m=>hex(m[1]));
 const theme={};
 for (const mode of ['dark','light']){
  const dark=mode==='dark';
  const values=spec.split(mode+': [')[1].split(']')[0].match(/0x\w+/g).map(hex);
  assert.equal(values.length,7);
  const colors={...Object.fromEntries(fields.map((k,i)=>[k,values[i]])),text:dark?'#e2e0ed':'#322d41',text_strong:dark?'#faf8ff':'#17142b',muted:dark?'#b3b0c4':'#5d586c',link:dark?tint:ink,accent:ink,accent_text:'#ffffff',mention_bg:ink+(dark?'48':'1c'),mention_text:dark?tint:ink};
  assert(contrast(colors.text,colors.chat)>=7);
  assert(contrast(colors.muted,colors.sidebar)>=4.5);
  assert(contrast(colors.accent_text,ink)>=4.5);
  assert(contrast(colors.link,colors.chat)>=4.5);
  theme[mode]={colors};
 }
 theme.style={body_size:16,widget_radius:10,window_radius:14,menu_radius:12,control_height:34};
 const id='karachat-'+name.toLowerCase();
 const pkg={manifest:{api_version:1,id,name:'DisIsCord '+name,version:'1.0.0',author:'KaraMaiL',license:'MIT',source:'',kind:'theme',capabilities:[],actions:[]},theme};
 fs.mkdirSync('KaraChat/themes',{recursive:true});
 fs.writeFileSync('KaraChat/themes/'+id+'.serein-extension',JSON.stringify(pkg,null,2)+'\n');
 presets.push(pkg);
}
fs.writeFileSync('KaraChat/presets.js','const presets = '+JSON.stringify(presets,null,2)+';\n');
console.log('7 icon sizes and 3 theme packages generated. Contrast checks passed for 6 palettes.');
