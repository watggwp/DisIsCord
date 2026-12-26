// Offline functional check of the editor and exported theme. No external dependencies.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(__dirname);
const html=fs.readFileSync('Studio.html','utf8');
const elements={};
let download,blob;
function el(){
 return {style:{setProperty(k,v){this[k]=v}},children:[],dataset:{},append(...kids){this.children.push(...kids)},setAttribute(k,v){this[k]=v},click(){download=this.download},focus(){this.focused=true}};
}
for(const [,key] of html.matchAll(/\bid="(\w+)"/g))elements[key]=el();
const modes=['dark','light'].map(mode=>({...el(),dataset:{mode}}));
const document={createElement:el,getElementById(id){return elements[id]||elements.colors.children.flatMap(row=>row.children).find(e=>e.id===id)},querySelectorAll(sel){assert.equal(sel,'[data-mode]');return modes}};
const context=vm.createContext({document,structuredClone,Blob,URL:{createObjectURL(b){blob=b;return 'blob:test'}},setTimeout(){}});
for(const file of ['presets.js','studio.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
(async()=>{
 assert.equal(elements.choices.children.length,3);
 for(const [i,b] of elements.choices.children.entries()){
  b.onclick();
  for(const mode of modes){
   mode.onclick();
   assert.equal(elements.preview.style['--chat'],document.getElementById('c-chat').value);
  }
  modes[0].onclick();
  const prev=document.getElementById('c-chat').value;
  const edit=document.getElementById('c-chat');
  edit.value='#181445';edit.oninput();
  elements.title.oninput({target:{value:'ทดสอบ '+i}});
  elements.radius.oninput({target:{value:'19'}});
  elements.save.onclick();
  assert(download.endsWith('.serein-extension'));
  const pkg=JSON.parse(await blob.text());
  assert.equal(pkg.manifest.name,'ทดสอบ '+i);
  assert.equal(pkg.manifest.kind,'theme');
  assert.deepEqual(pkg.manifest.capabilities,[]);
  assert.deepEqual(pkg.manifest.actions,[]);
  assert.equal(pkg.theme.dark.colors.chat,'#181445');
  assert.notEqual(pkg.theme.light.colors.chat,'#181445');
  assert.equal(pkg.theme.style.widget_radius,19);
  elements.reset.onclick();
  assert.equal(edit.value,prev);
 }
 console.log('PASS: palette selection, light/dark separation, Thai names, color edits, radius, file export, reset.');
})().catch(err=>{console.error(err);process.exitCode=1});
