import {circle,ring,translate} from './materials.mjs';

// Each cropped layer has its own pivot in the common 800-unit coordinate system.
const hand = (width, height, pivot, body) => ({width,height,pivot,body});
const shadow = (d,opacity) => `<path filter="url(#shade)" fill="#030b14" opacity="${opacity}" d="${d}"/>`;
const spade = (length, width) => {
  const edge = `M0 -${length} L${width} -${length-19} V4 H-${width} V-${length-19}Z`;
  return [
    `<path d="${edge}" fill="url(#steel)" stroke="#d8dfe6" stroke-width=".85"/>`,
    `<rect x="-4.95" y="-${length-19}" width="9.9" height="${length-52}" rx="2.3" fill="url(#lume)" stroke="#bec6ce" stroke-width=".8"/>`,
    `<path d="M0 -${length-1} L${width-.1} -${length-19} H0Z" fill="#ffffff" opacity=".34"/>`
  ].join('');
};
const shadowBlade = length => shadow(`M0 -${length} L9 -${length-21} V6 H-9 V-${length-21}Z`,.29);
const hub = `
  ${translate(0,1.8,circle(26.75,'#889297'))}
  ${circle(26,'url(#axle)')}
  ${ring(24.8,'#fafcfc',1.25,.42)}
  ${circle(17.5,'url(#steel)')}
  ${ring(17.3,'#939ea7',1,.4)}
`;

const sweepPath = 'M-1.6 -268 H1.6 L2.45 -156 L11.4 -123 L3.7 -110 L5.25 -10 L11 108 H-11 L-5.25 -10 L-3.7 -110 L-11.4 -123 L-2.45 -156 Z';
const sweep = `
  <path d="${sweepPath}" fill="url(#copper)" stroke="#622416" stroke-width=".65"/>
  <path d="M0 -148 L6.6 -124 L0 -115 L-6.6 -124Z" fill="url(#lume)" stroke="#bdbcb9" stroke-width="1"/>
  ${circle(11.9,'url(#copper)')}
  ${circle(7.6,'url(#axle)')}
  ${ring(7.25,'#4e2a20',1.1,.4)}
  <path d="M3.3 -3.4 H-1.8 C-5.2 -3.4 -5.2 0 -1.8 0 H1.8 C5.2 0 5.2 3.4 1.8 3.4 H-3.5" stroke="#483f36" stroke-width="1.7" fill="none"/>
`;

const needlePath = 'M-3.9 0 L-2.1 -72 L0 -75 L2.1 -72 L3.9 0Z';
const needle = `
  ${translate(1.5,4,shadow(needlePath,.24))}
  <path d="${needlePath}" fill="url(#copper)"/>
  ${circle(12.1,'url(#copper)')}
  ${circle(5.2,'url(#pin)')}
  ${ring(4.9,'#43231b',.85)}
  ${circle(1.15,'#fcfff3','cy="-1.85"')}
`;

export const hands = {
  gauge: hand(36,100,80,needle),
  hour_shadow: hand(90,240,190,shadowBlade(174)+circle(45,'url(#shadow)')),
  hour: hand(56,210,180,circle(25,'url(#steel)')+spade(173,9.75)),
  minute_shadow: hand(44,300,270,shadowBlade(257)),
  minute: hand(58,300,270,spade(258,8.35)+hub),
  sweep_shadow: hand(46,400,280,shadow(sweepPath,.28)),
  sweep: hand(32,400,280,sweep)
};
