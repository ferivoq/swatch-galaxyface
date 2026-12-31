import {hands} from './hands.mjs';
import {registers} from './dial.mjs';
import {glyphs} from './lettering.mjs';
import {group,rotate,translate} from './materials.mjs';

// The watch reads Wear OS data sources. Only the picker and offline preview
// use these example measurements.
const readings = {
  battery: {
    expression:'[BATTERY_PERCENT]', format:'%d%%', size:28,
    angle:'[BATTERY_PERCENT] * 1.8 - 90',
    sample:'82%', sampleAngle:57.6
  },
  steps: {
    expression:'[STEP_COUNT]', format:'%d', size:23,
    angle:'[STEP_GOAL] &gt; 0 ? [STEP_PERCENT] * 1.8 - 90 : clamp([STEP_COUNT] * 0.018 - 90, -90, 90)',
    sample:'6248', sampleAngle:22.464
  },
  heart: {
    expression:"round([HEART_RATE]) &gt; 0 ? round([HEART_RATE]) : &quot;--&quot;", format:'%s', size:30,
    angle:'round([HEART_RATE]) * 0.75 - 90',
    sample:'72', sampleAngle:-36
  }
};
export const gauges = registers.map(r=>({...r,...readings[r.id]}));
export const layers = [
  ['hour_shadow','HourHand',2,9],
  ['hour','HourHand',0,0],
  ['minute_shadow','MinuteHand',2,9],
  ['minute','MinuteHand',0,0],
  ['sweep_shadow','SecondHand',2,6],
  ['sweep','SecondHand',0,0]
].map(([id,type,x,y]) => ({id,type,x,y,...hands[id]}));

function sampleText({size,sample},ambient) {
  const scale = size/26;
  const chars = [...sample].map(ch=>glyphs[ch]);
  let x = -chars.reduce((sum,c)=>sum+c.width,0)/2;
  const text = chars.map(c=>{
    const shape = translate(x,-13,c.path);
    x += c.width;
    return shape;
  }).join('');
  return group(`translate(0 ${ambient ? 19 : 33}) scale(${scale})`,text);
}
export function sampleGauges(ambient=false) {
  const dials = gauges.map(g=>translate(g.x,g.y,
    sampleText(g,ambient) + (ambient ? '' : rotate(g.sampleAngle,hands.gauge.body))
  )).join('');
  return `<g color="${ambient ? '#95a6ab' : '#16252e'}">${dials}</g>`;
}
export const sampleAngles = {HourHand:304,MinuteHand:48,SecondHand:222};
export function sampleHands(ambient) {
  return layers.map(({id,type,x,y,body})=> {
    if (ambient && id!=='hour' && id!=='minute') return '';
    return translate(x,y,rotate(sampleAngles[type],body));
  }).join('');
}
