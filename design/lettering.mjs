// The dial is drawn entirely in paths so its lettering stays the same on every host.
const bezelDigits = [
  'M0 -5.3 A4.45 4.45 0 0 1 8.9 -5.3 V5.3 A4.45 4.45 0 0 1 0 5.3 Z',
  'M4.45 -9.65 V9.65',
  'M0 -5.4 C0 -11.2 8.9 -11.2 8.9 -5.4 C8.9 .1 0 .4 0 9.5 H9',
  'M0 -6 C.4 -11.3 8.9 -11 8.9 -5.3 Q8.9 -.4 4.25 -.4 Q9 -.3 9 4.9 C9 11.4 .3 11.2 -.1 5.4',
  'M7.25 9.7 V-9.4 H5.4 L-.6 4 H10',
  'M8.8 -9.55 H.55 V-.8 C2 -4.4 9.1 -4.1 9.1 .7 V5.2 C9.1 11.3 .4 11.3 0 5.7',
  'M8.6 -6.2 C8 -10.9 0 -11.3 0 -5 V5 A4.45 4.65 0 1 0 8.9 5 V2.1 C8.9 -3.4 .5 -3 0 1.8',
  'M-.4 -4.8 V-9.5 H9 L2.1 9.65',
  'M4.45 -.5 C-1.6 -.5 -1.6 -9.7 4.45 -9.7 C10.4 -9.7 10.4 -.5 4.45 -.5 C-1.8 -.5 -1.8 9.75 4.45 9.75 C10.6 9.75 10.6 -.5 4.45 -.5 Z',
  'M.1 6 C.5 10.8 8.9 11.6 8.9 5 V-5 A4.45 4.65 0 1 0 0 -5 V-2 C0 3.8 8.4 3.7 8.9 -1.9'
];

const registerDigits = [
  'M3 -7.65 H13.1 Q16 -7.65 16 -4.8 V4.8 Q16 7.65 13.1 7.65 H3 Q0 7.65 0 4.8 V-4.8 Q0 -7.65 3 -7.65Z',
  'M8 -7.75 V7.75',
  'M0 -4.8 Q0 -7.65 3 -7.65 H13 Q16 -7.65 16 -5 V-4 Q16 -2.6 14.2 -1.8 L2 4.3 Q0 5.4 0 7.65 H16',
  'M0 -4.3 Q0 -7.65 3 -7.65 H12.6 Q16 -7.65 16 -4.8 V-3 Q16 -.2 13 -.2 H7 H13 Q16 -.2 16 2.8 V4.8 Q16 7.65 12.6 7.65 H3 Q0 7.65 0 4.4',
  'M13 7.8 V-7.65 H7.3 L-.3 3.9 H16.4',
  'M16 -7.65 H.4 V-.8 H13 Q16 -.8 16 2.1 V4.8 Q16 7.65 13 7.65 H3 Q0 7.65 0 4.5',
  'M15.9 -4.4 Q15.9 -7.65 12.9 -7.65 H3 Q0 -7.65 0 -4.7 V4.7 Q0 7.65 3 7.65 H13 Q16 7.65 16 4.7 V2.7 Q16 -.1 13 -.1 H0',
  'M0 -7.65 H16 L4.9 7.65',
  'M3 -.2 Q0 -.2 0 -3 V-4.8 Q0 -7.65 3 -7.65 H13 Q16 -7.65 16 -4.8 V-3 Q16 -.2 13 -.2 H3 Q0 -.2 0 2.7 V4.7 Q0 7.65 3 7.65 H13 Q16 7.65 16 4.7 V2.7 Q16 -.2 13 -.2Z',
  'M.1 4.4 Q.1 7.65 3 7.65 H13 Q16 7.65 16 4.7 V-4.7 Q16 -7.65 13 -7.65 H3 Q0 -7.65 0 -4.7 V-2.7 Q0 .1 3 .1 H16'
];

export function number(value, x, y) {
  const digits = [...String(value)];
  const widths = digits.map(d => d === '1' ? 2.4 : 8.9);
  const gap = 4.25;
  let left = -(widths.reduce((a,b) => a+b) + gap * (digits.length-1)) / 2;
  const paths = digits.map((d,i) => {
    const dx = left - (d === '1' ? 3.25 : 0);
    left += widths[i] + gap;
    return `<path transform="translate(${dx} 0)" d="${bezelDigits[d]}"/>`;
  });
  return `<g transform="translate(${x} ${y})" stroke-width="2.65" fill="none" stroke-linejoin="round" stroke-linecap="round">${paths.join('')}</g>`;
}

// Single-stroke engraved capitals. Each entry gives the advance and the stroke.
const capitals = {
  A: [17,'M0 15 L7.4 0 H9.6 L17 15 M3.1 9.9 H13.9'],
  C: [16,'M15.8 2.9 C13.3 -.6 4 -1.1 1.4 3.3 C-.5 6.2 -.3 10.2 2 12.6 C5 16.3 13 15.6 16 12'],
  D: [16,'M0 0 H7.9 C13 0 16 2.9 16 7.5 S13 15 7.9 15 H0Z'],
  E: [13,'M13 0 H0 V15 H13 M0 7.4 H11.7'],
  'È': [13,'M13 0 H0 V15 H13 M0 7.4 H11.7 M4 -6 L9 -3'],
  H: [15,'M0 0 V15 M15 0 V15 M0 7.3 H15'],
  I: [0,'M0 0 V15'],
  M: [20,'M0 15 V0 H1.7 L10 12.4 L18.3 0 H20 V15'],
  O: [18,'M9 0 C21 0 21 15 9 15 C-3 15 -3 0 9 0Z'],
  R: [15,'M0 15 V0 H10.3 C16.4 0 16.4 8.1 10.3 8.1 H0 M9.6 8.1 L15 15'],
  S: [14,'M13.5 0 H4.3 C-1.35 0 -1.35 7.48 4.3 7.48 H9.7 C15.4 7.48 15.4 15 9.7 15 H0'],
  T: [16,'M0 0 H16 M8 0 V15'],
  W: [23,'M0 0 L6 15 H7 L11.5 2 L16 15 H17 L23 0'],
  Y: [17,'M0 0 L8.5 8.5 L17 0 M8.5 8.5 V15'],
};
export function curvedLabel(str, radius, angle, scale, gap, thickness) {
  const letters = [...str].map(l => capitals[l]);
  let pos = -(letters.reduce((s,[w]) => s+w+gap,0)-gap)/2;
  const paths = letters.map(([w,d]) => {
    const a = angle + (pos+w/2)*(angle > 90 ? -scale : scale)*180/(Math.PI*radius);
    pos += w + gap;
    return `<path transform="rotate(${a}) translate(0 ${-radius}) rotate(${angle > 90 ? 180 : 0}) scale(${scale}) translate(${-w/2} -7.5)" d="${d}"/>`;
  });
  return `<g fill="none" stroke-width="${thickness}" stroke-linejoin="round">${paths.join('')}</g>`;
}

// Centered at noon, from the top of the Omega symbol to the Swatch baseline.
export const signature = `
<g transform="translate(0 -207)" fill="currentColor">
  <path d="M-15 21.3 L-12.5 23.2 H-8.8 C-19.4 15 -14.9 0 0 0 C14.9 0 19.4 15 8.8 23.2 H12.5 L15 21.3 L13.7 26.4 H3.1 C13.3 18.4 11.6 2 0 2 C-11.6 2 -13.3 18.4 -3.1 26.4 H-13.7 Z"/>
  <g transform="translate(-55 33)" fill-rule="evenodd">
    <path d="M0 10.6 A11.1 10.6 0 1 1 22.2 10.6 A11.1 10.6 0 1 1 0 10.6 M3.7 10.6 A7.4 7.2 0 1 0 18.5 10.6 A7.4 7.2 0 1 0 3.7 10.6"/>
    <path d="M23 20.8 29.5 -.55 36 13.1 42.2 -.55 49 20.8 H44.4 L41 9.8 36 20.7 30.7 9.8 27.5 20.8Z"/>
    <path d="M51 .6 H64.4 V3.9 H54.8 V9 H63.3 V12.3 H54.8 V17.4 H64.4 V20.8 H51Z"/>
    <path d="M86.5 5.1 83.3 7 C79.3 1 70.2 3.4 70.2 10.5 C70.2 19.1 82.4 20.4 84.1 13.1 H77 V9.7 H88.1 C89 25 66.3 25.1 66.3 10.6 C66.3 -.5 80.4 -4 86.5 5.1Z"/>
    <path d="M88.3 20.8 99.3 -.65 110.6 20.8 H106.2 L103.9 16.3 H94.8 L92.4 20.8Z M96.2 13.2 H102.4 L99.3 6.7Z"/>
  </g>
  <path d="M-4.45 63.5 4.45 72.2 M-4.45 72.2 4.45 63.5" stroke="currentColor" stroke-width="1.8"/>
  <g transform="translate(-42 78)" stroke="currentColor" stroke-width="2.85" fill="none" stroke-linecap="round">
    <path d="M11 4 H3.4 C-.6 4 -.6 9.15 3.4 9.15 H9 C13.1 9.15 13.1 14.3 9 14.3 H.65"/>
    <path d="M16.5 4 V11.5 C16.5 15.8 23 15.8 23 11.5 V4 M23 11.5 C23 15.8 29.5 15.8 29.5 11.5 V4"/>
    <path d="M44.7 14.3 V4 H39.4 C32.3 4 32.3 14.3 39.4 14.3 H41.5 M50.4 .3 V10.5 Q50.4 14.3 54.5 14.3 H55 M50.4 4 H55"/>
    <path d="M69 5.7 C65.6 1.7 58.8 3.8 58.8 9.15 S65.8 16.4 69 12.6 M73.3 .25 V14.3 M73.3 9 C73.3 2.2 83.6 2.2 83.6 9 V14.3"/>
  </g>
</g>`;

// Connected engraving on the left of the lower register.
export const speedmaster = `
<g transform="translate(-221 22) scale(1.02 1.04)" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round">
  <path d="M33 18.8 C35 9.4 14 10 13.4 17.4 C12.8 24.7 28.7 21.5 27.2 29.1 C25.5 37 4.9 36.3 8.8 26.7"/>
  <path d="M30.7 25.9 Q36 24.1 40 18.6 L29.1 35.6 M38.7 20.3 C45.2 16.3 48.4 17.4 44.6 22.5 C38 32.7 46.5 26.9 50 25.5 C54 24 61.3 22 61 19.9 C60.3 16.1 51.3 18 50.2 24.4 Q49.4 32.3 64.2 25.2 C68.2 23.7 75.6 22 75.1 19.8 C74.3 15.9 65.2 18.1 64.4 24.5 Q64.5 31.7 78.9 25.1"/>
  <path d="M87 20.3 C85.3 16.2 81.1 17.6 78.7 23.3 C76.2 29.7 82.7 29.4 84.1 26.4 L93.8 10.5 L84.9 25.5 Q82 31.3 92.4 25.1 M90.1 28.1 96.1 18.2 M95.1 19.6 Q105.8 14.7 100.4 22.4 L97.2 28.1 101.6 20.9 C107 16.3 111.8 16.9 106.3 24.3 Q101.7 32.8 113.6 25.1"/>
  <path d="M122.6 20.9 C121.1 16.5 116.9 16.1 113.9 23.2 C111.7 29.9 117.2 29.1 119.5 26.5 L125.2 18.1 C112.9 38.5 130.3 21.9 134.8 15.4 M133.4 17.3 C141.4 24.8 131.5 31.3 127.3 26.7 M136.1 24.7 141.3 23 M147.2 10.5 139.3 24.6 Q135.6 32 146 25.1 M140.4 15.6 H149.2"/>
  <path d="M147.5 25.5 C151.3 24 158.3 21.3 157.8 19.6 C156 15.4 147.1 18.9 146.8 24.4 C146.5 31.7 160.7 28.1 165.8 15.7 M165 17.8 C175.3 19.6 159.3 30 168.3 27.8 L172 25.8"/>
</g>`;

export const moonSwatch = `
<g transform="translate(51 39)" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linejoin="miter">
  <path d="M0 10 L3.7 1.2 7.8 8.4 12 1.2 15.7 10 M20 5 A7 4.6 0 1 0 34 5 A7 4.6 0 1 0 20 5 M38 5 A7 4.6 0 1 0 52 5 A7 4.6 0 1 0 38 5 M57 10 V.6 L68 9.2 V0"/>
  <path d="M85.2 -.6 H76.7 C72.5 -.6 72.5 5 76.7 5 H82.4 C86.5 5 86.5 10.6 82.4 10.6 H73.5" stroke="#92d2c1" stroke-width="2.85"/>
  <path d="M90 0 94.7 9 99 1 103.5 9 108 0 M110 10 L116.5 .4 123.3 10 M112.5 6.4 H120.5 M123 0 H136 M129.5 0 V10 M150.8 2 C147 -1.5 138.3 -.1 138.3 5 S147 11.5 150.8 8 M155 .1 V10 M155 5 H166 M166 .1 V10" transform="translate(6.6 0) scale(.93 1)"/>
</g>`;

// Bitmap font for the Wear OS readouts. All glyphs share the same 26-unit em.
export const glyphs = Object.fromEntries([...registerDigits.keys(), '%', '-'].map(char => {
  const symbol = char === '%' ? 'M1 8 15 -8 M6.2 -5 A3 3 0 1 1 .2 -5 A3 3 0 1 1 6.2 -5 M15.8 5 A3 3 0 1 1 9.8 5 A3 3 0 1 1 15.8 5'
    : char === '-' ? 'M3 0 H13' : registerDigits[char];
  const width = char === 1 ? 9 : char === '-' ? 16 : 23;
  const name = char === '%' ? 'percent' : char === '-' ? 'dash' : 'digit_' + char;
  return [char, {
    width, name,
    path: `<path transform="translate(${width/2-8} 13) scale(1 1.18)" d="${symbol}" stroke="currentColor" stroke-width="${char === '%' ? 2.55 : 3.25}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  }];
}));
