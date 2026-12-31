import {dialMaterials,handMaterials} from '../design/materials.mjs';
import {dial} from '../design/dial.mjs';
import {layers,sampleAngles,sampleGauges} from '../design/layout.mjs';

export function previewPage() {
  const hands = layers.map(({id,type,x,y,body}) =>
    `<g transform="translate(${x} ${y})"${id==='hour'||id==='minute' ? '' : ' class="lit"'}>
      <g data-hand="${type}" transform="rotate(${sampleAngles[type]})">${body}</g>
    </g>`).join('\n');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mint Chronograph</title>
<style>
:root{color-scheme:light dark}
body{margin:0;color:var(--foreground,CanvasText);font-family:var(--font-sans,system-ui,sans-serif)}
main{margin:auto;max-width:468px;display:grid;justify-items:center;gap:17px}
svg{display:block;width:100%;height:auto;overflow:visible}
.dark,.ambient .lit{display:none}
.ambient .dark{display:inline}
.controls{display:flex;gap:3px;padding:3px;background:var(--muted,color-mix(in srgb,currentColor 7%,transparent));border-radius:24px}
button{color:inherit;background:transparent;border:0;border-radius:20px;cursor:pointer;font:500 13px/1.2 var(--font-sans,system-ui,sans-serif);padding:9px 14px;white-space:nowrap}
button[aria-pressed=true]{color:var(--primary-foreground,Canvas);background:var(--primary,CanvasText)}
button:focus-visible{outline:2px solid var(--ring,Highlight);outline-offset:2px}
output{font-size:12px;color:var(--muted-foreground,GrayText);text-align:center;margin-top:-7px}
@media(max-width:325px){button{font-size:12px;padding:8px}}
</style>
</head>
<body>
<main>
<svg viewBox="-400 -400 800 800" role="img" aria-label="Round Mint Chronograph with sample values of 82 percent battery, 6,248 steps and 72 beats per minute.">
<defs>${dialMaterials}${handMaterials}</defs>
<g class="lit">${dial()}${sampleGauges()}</g>
<g class="dark">${dial(true)}${sampleGauges(true)}</g>
${hands}
</svg>
<div class="controls" role="group" aria-label="Preview mode">
<button data-mode="sample" aria-pressed="true">Photo time</button>
<button data-mode="live" aria-pressed="false">Live time</button>
<button data-mode="ambient" aria-pressed="false">Always on</button>
</div>
<output>Sample readings · 82% battery · 6,248 steps · 72 bpm</output>
</main>
<script>
const watch=document.querySelector('svg');
const hands=[...watch.querySelectorAll('[data-hand]')];
const buttons=[...document.querySelectorAll('button')];
let timer;
function select(mode){
  clearInterval(timer);
  watch.classList.toggle('ambient',mode==='ambient');
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
  function update(){
    const now=new Date();
    const seconds=Math.floor((now.getSeconds()+now.getMilliseconds()/1000)*5)/5;
    const minutes=now.getMinutes()+(mode==='ambient'?0:seconds/60);
    const angles=mode==='sample'?${JSON.stringify(sampleAngles)}:{
      HourHand:(now.getHours()%12+minutes/60)*30,MinuteHand:6*minutes,SecondHand:6*seconds};
    for(const hand of hands)hand.setAttribute('transform','rotate('+angles[hand.dataset.hand]+')');
  }
  update();
  if(mode!=='sample')timer=setInterval(update,mode==='ambient'?1000:200);
}
for(const button of buttons)button.addEventListener('click',()=>select(button.dataset.mode));
</script>
</body></html>`;
}
