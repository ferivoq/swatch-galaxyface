import { circle, group, ring, rotate, seq, stroke, translate } from './materials.mjs';
import { curvedLabel, moonSwatch, number, signature, speedmaster } from './lettering.mjs';

// The printed dot is positioned by elapsed seconds. The nearby numeral stays
// upright, with small optical offsets around the crowded right-hand quadrant.
function tachymeter() {
  const values = [60,65,70,75,80,85,90,100,110,120,130,140,150,160,170,180,190,200,225,250,275,300,350,400,500];
  const offsets = {
    70:[-2,-1],75:[-2,-1],80:[-2,0],85:[-2,0],500:[-5,-5],400:[-6,-6],350:[-6,-8],300:[-4,-12],275:[-4,-14],250:[-4,-17],
    225:[-4,15],200:[-4,12],190:[-5,10],180:[-5,9],170:[-4,7],160:[-3,6],
    150:[-2,5],140:[-1,4],130:[0,2],110:[0,2],100:[1,3],90:[0,3]
  };
  const labels = values.map(value => {
    const a = 120 * Math.PI / value;
    const [dx,dy] = offsets[value] || [0,0];
    const x = Math.sin(a), y = -Math.cos(a);
    return translate(347*x,347*y,circle(3.55,'currentColor')) + number(value,366*x+dx,366*y+dy);
  }).join('\n');
  const graduations = [105,115,125,135,145].map(v => stroke(21600/v,341,361,2,'currentColor')).join('');
  return `<g stroke="currentColor">
    ${curvedLabel('TACHYMÈTRE',366,20.45,1.022,3.8,2.4)}
    ${labels}
    ${rotate(48,circle(3.45,'currentColor','cy="-347"'))}
    ${graduations}
    ${seq(39,i => (i+61)%5 === 0 && i!==34 ? '' : stroke(21600/(i+61),341,i===34 ? 361 : 354.5,2.1,'currentColor'))}
  </g>`;
}

function baton(index, ambient) {
  const short = [2,6,10].includes(index);
  const h = short ? 31 : 53;
  const w = 12.6;
  const block = `<rect x="${-w/2}" y="-279" width="${w}" height="${h}" rx="2.7"`;
  const dots = index === 0 ? [-16,16].map(x => translate(x,-232,circle(6.6,ambient ? '#acbbbe' : 'url(#baton)'))).join('') : '';
  return rotate(index*30, dots + (ambient ? `${block} fill="#b9c9cd"/>` : `
    ${block} fill="#07101b" opacity=".65" transform="translate(0 2.8)"/>
    ${block} fill="url(#baton)" stroke="#d1dce3" stroke-width=".55"/>
    <rect x="-4.2" y="-277" width="8.4" height="${h-5}" fill="#f3f5f3" opacity=".55" rx="1.8"/>
    <path d="M-5 ${-282+h} H5" stroke="#abafb7" stroke-width=".9"/>
  `));
}

function chapter(ambient) {
  const ticks = seq(180,i => {
    const major = i%3===0;
    if (ambient && !major) return '';
    const outer = 292;
    const inner = !major || i%15===0 || [87,93].includes(i) ? 284.5 : 251;
    return stroke(i*2,inner,outer, i%15===0 ? 4.35 : major ? 2.02 : 1.94,
      major ? 'currentColor' : '#d3dde6', major ? .95 : .82);
  });
  return `${ticks}
    ${ring(244,'currentColor',1.85,.94)}
    ${seq(12,i => baton(i,ambient))}
    <g stroke="currentColor">
      ${curvedLabel('SWISS',269.8,186.42,.528,3.7,3.1)}
      ${curvedLabel('MADE',269.8,173.58,.53,4.2,3.1)}
    </g>`;
}

const icons = {
  battery: `<g stroke="#192932" fill="none" stroke-width="3.3">
    <rect x="-17.5" y="-8.8" width="31.8" height="17.6" rx="3.6"/>
    <path d="M18 -3.8 V3.8"/>
    <path d="M-11 -5 V5 M-5 -5 V5 M1 -5 V5 M7 -5 V5" stroke-width="3.9"/>
  </g>`,
  steps: `<g fill="#192932" transform="rotate(15)">
    <path d="M-13 3 C-20 -13 -3 -20 -3 -4 Q-3 1 -4.7 3Z M-12 6 H-4 V8 C-3 17 -13 16 -12 6Z"/>
    <path d="M4 -2 C0 -16 11 -23 14 -11 Q15 -7 12.3 -2Z M3.7 1 H12 V3 C12 12 2.7 10 3.7 1Z"/>
  </g>`,
  heart: `<path fill="#722b23" d="M0 13 C-3 10 -16 2 -16 -6 C-16 -14 -6 -18 0 -10 C6 -18 16 -14 16 -6 C16 2 3 10 0 13Z"/>`
};

export const registers = [
  { id: 'battery', x:-130, y:-74, count:12 },
  { id: 'steps', x:130, y:-74, count:10 },
  { id: 'heart', x:0, y:150, count:12 }
];

function register({id,x,y,count},ambient) {
  if (ambient) {
    const symbol = icons[id].replaceAll('#192932','#738991').replace('#722b23','#a4665b');
    return translate(x,y,ring(86.7,'#485764',2.2)+ring(70.8,'#2d3e49',2.5)
      +seq(count,i=>stroke(i*360/count,69,82,2.4,'#40505a'))+translate(0,-21,symbol));
  }
  const grooves = seq(42,i => ring(6+i*1.83,'#405363',.46,.075));
  const ticks = seq(count,i => stroke(i*360/count,i===count/2 ? 73 : 64.5,82.7,2.78,'#222d36'));
  return translate(x,y,`
    ${translate(0,2,circle(96,'url(#registerShadow)'))}
    ${circle(87.9,'#0e1b28')}
    ${circle(86.8,'url(#porcelain)')}
    ${circle(71,'url(#sunken)')}
    ${grooves}
    ${ring(70.8,'#29333b',4.45)}
    ${ring(85.9,'#f3f7fa',1,.6)}
    ${ticks}
    ${translate(id==='steps' ? -27 : 0,-37,icons[id])}
    ${translate(1,6,circle(20,'url(#axleShadow)'))}
  `);
}

export function dial(ambient=false) {
  const bezel = ambient ? circle(400,'#000') : [
    circle(400,'url(#ceramic)'),circle(400,'url(#edge)'),
    circle(393.3,'url(#bezel)'),circle(393.3,'url(#innerBevel)'),
    ring(393.3,'#40505c',.95,.7),
    circle(335,'url(#rim)'),circle(330,'url(#crystal)'),
    circle(330,'url(#specular)','mask="url(#shine)"'),
    circle(297.6,'url(#enamel)'),circle(297.6,'url(#falloff)'),
    ring(297.7,'#080f17',1,.55)
  ].join('\n');
  return `${bezel}
    <g color="${ambient?'#445564':'#f0f3f7'}">${tachymeter()}</g>
    <g color="${ambient?'#677d85':'#e4e9ef'}">
      ${chapter(ambient)}
      ${registers.map(r => register(r,ambient)).join('\n')}
      ${signature}
      ${speedmaster}
      ${moonSwatch}
    </g>
    ${ambient ? '' : circle(298,'url(#glassLight)')}`;
}
