import {previewPage} from './preview.mjs';
import {watchface} from './format.mjs';
import {mkdirSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {dialMaterials,handMaterials} from '../design/materials.mjs';
import {dial} from '../design/dial.mjs';
import {glyphs} from '../design/lettering.mjs';
import {hands} from '../design/hands.mjs';
import {sampleGauges,sampleHands} from '../design/layout.mjs';

const drawable = 'build/res/drawable-nodpi';
for (const dir of [drawable,'build/svg','dist']) mkdirSync(dir,{recursive:true});
function svg(body, defs='', width=800, height=800, x=-400, y=-400) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${x} ${y} ${width} ${height}"><defs>${defs}</defs>${body}</svg>\n`;
}
function raster(name,art,scale=1) {
  writeFileSync(`build/svg/${name}.svg`,art);
  execFileSync('rsvg-convert',['-z',String(scale),'-o',`${drawable}/${name}.png`],{input:art});
}
const active = dial();
const ambient = dial(true);
raster('dial',svg(active,dialMaterials));
raster('ambient',svg(ambient,dialMaterials),.75);
for (const [name,{width,height,pivot,body}] of Object.entries(hands)) {
  raster(name,svg(body,handMaterials,width,height,-width/2,-pivot),1.5);
}
for (const {name,path,width} of Object.values(glyphs)) {
  raster(name,svg(`<g color="#FFFFFF">${path}</g>`,'',width,26,0,0),2);
}
const preview = svg(active + sampleGauges() + sampleHands(false),dialMaterials+handMaterials);
const alwaysOn = svg(ambient + sampleGauges(true) + sampleHands(true),dialMaterials+handMaterials);
raster('preview',preview,.6);
for (const [name,art] of [['Mint-Chronograph',preview],['Always-On',alwaysOn]]) {
  execFileSync('rsvg-convert',['-o',`dist/${name}.png`],{input:art});
}

mkdirSync('build/res/raw',{recursive:true});
writeFileSync('build/res/raw/watchface.xml',watchface);
writeFileSync('dist/Preview.html',previewPage());
