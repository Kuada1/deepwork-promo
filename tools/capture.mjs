import fs from 'node:fs';
import path from 'node:path';

const port = process.argv[2];
const outDir = process.argv[3];
const fps = Number(process.argv[4] || 30);
const dur = Number(process.argv[5] || 30);
const startFrame = Number(process.argv[6] || 0);
const endFrame = process.argv[7] ? Number(process.argv[7]) : Math.round(dur * fps);
const vw = Number(process.argv[8] || 0);
const vh = Number(process.argv[9] || 0);

function sleep(ms){ return new Promise(r => setTimeout(r, ms)); }

async function getPage(){
  for(let i=0;i<60;i++){
    try{
      const res = await fetch('http://127.0.0.1:'+port+'/json/list');
      const list = await res.json();
      const pages = list.filter(t => t.type === 'page' && t.webSocketDebuggerUrl);
      const page = pages.find(p => (p.url||'').includes('index.html')) || pages[0];
      if(page && page.webSocketDebuggerUrl) return page;
    }catch(e){}
    await sleep(300);
  }
  throw new Error('no debuggable page');
}

const page = await getPage();
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve,reject)=>{ ws.onopen = resolve; ws.onerror = (e)=>reject(new Error('ws error')); });

let msgId = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if(m.id && pending.has(m.id)){
    const {resolve,reject} = pending.get(m.id);
    pending.delete(m.id);
    if(m.error) reject(new Error(JSON.stringify(m.error))); else resolve(m.result);
  }
};
function send(method, params){
  params = params || {};
  return new Promise((resolve,reject)=>{
    const id = ++msgId;
    pending.set(id,{resolve,reject});
    ws.send(JSON.stringify({id,method,params}));
  });
}

await send('Page.enable');
await send('Runtime.enable');
if(vw && vh){
  await send('Emulation.setDeviceMetricsOverride',{width:vw,height:vh,deviceScaleFactor:1,mobile:false});
  await send('Emulation.setVisibleSize',{width:vw,height:vh}).catch(()=>{});
}
await send('Page.navigate',{url: page.url});
await sleep(600);
// sanity: ensure render hook present
const chk = await send('Runtime.evaluate',{expression:'typeof window.__render',returnByValue:true});
console.log('render hook:', chk.result && chk.result.value);

fs.mkdirSync(outDir,{recursive:true});
for(let i=startFrame;i<endFrame;i++){
  const t = i / fps;
  await send('Runtime.evaluate',{ expression: 'window.__render(' + t.toFixed(5) + ');', returnByValue:true });
  const clip = (vw && vh) ? {x:0,y:0,width:vw,height:vh,scale:1} : undefined;
  const shot = await send('Page.captureScreenshot',{format:'png', fromSurface:true, captureBeyondViewport:false, clip: clip});
  fs.writeFileSync(path.join(outDir, 'f'+String(i).padStart(4,'0')+'.png'), Buffer.from(shot.data,'base64'));
  if(i % 90 === 0) console.log('frame', i, '/', endFrame);
}
console.log('DONE', endFrame - startFrame, 'frames ->', outDir);
ws.close();
process.exit(0);
