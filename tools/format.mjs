import {glyphs} from '../design/lettering.mjs';
import {gauges,layers} from '../design/layout.mjs';
import {hands} from '../design/hands.mjs';

const ambientAlpha = alpha => `<Variant mode="AMBIENT" target="alpha" value="${alpha}"/>`;
function bounds({width,height,pivot,x,y}) {
  return `x="${400+x-width/2}" y="${400+y-pivot}" width="${width}" height="${height}" pivotX="0.5" pivotY="${(pivot/height).toFixed(7)}"`;
}

function gauge({id,x,y,size,format,expression,angle},ambient) {
  return `
            <!-- ${id} -->${ambient ? '' : `
            <PartImage ${bounds({...hands.gauge,x,y})}>
                <Transform target="angle" value="${angle}"/>
                <Image resource="gauge"/>
            </PartImage>`}
            <PartText x="${400+x-64}" y="${400+y+(ambient ? -1 : 13)}" width="128" height="40">${id==="steps" ? '\n                <Transform target="scaleX" value="[STEP_COUNT] &gt; 99999 ? 0.8 : 1"/>' : ''}
                <Text align="CENTER" maxLines="1">
                    <BitmapFont family="Register" size="${size}" color="${ambient ? '#95a6ab' : '#16252e'}">
                        <Template>${format}<Parameter expression="${expression}"/></Template>
                    </BitmapFont>
                </Text>
            </PartText>`;
}
function clockHand(layer) {
  const {id,type} = layer;
  const masked = id.endsWith('_shadow') || type==='SecondHand';
  return `            <${type} resource="${id}" ${bounds(layer)}${masked ? `>
                ${ambientAlpha(0)}${type==='SecondHand' ? '\n                <Sweep frequency="5"/>' : ''}
            </${type}>` : '/>'}`;
}

export const watchface = `<?xml version="1.0" encoding="utf-8"?>
<WatchFace width="800" height="800" clipShape="CIRCLE">
    <Metadata key="CLOCK_TYPE" value="ANALOG"/>
    <Metadata key="PREVIEW_TIME" value="10:08:37"/>
    <BitmapFonts>
        <BitmapFont name="Register">
${Object.entries(glyphs).map(([char,{name,width}])=>`            <Character name="${char}" resource="${name}" width="${width}" height="26"/>`).join('\n')}
        </BitmapFont>
    </BitmapFonts>
    <Scene backgroundColor="#000000">
        <Group name="Interactive" x="0" y="0" width="800" height="800">
            ${ambientAlpha(0)}
            <PartImage x="0" y="0" width="800" height="800">
                <Image resource="dial"/>
            </PartImage>
${gauges.map(g=>gauge(g,false)).join('\n')}
        </Group>
        <Group name="Ambient" x="0" y="0" width="800" height="800" alpha="0">
            ${ambientAlpha(255)}
            <PartImage x="0" y="0" width="800" height="800">
                <Image resource="ambient"/>
            </PartImage>
${gauges.map(g=>gauge(g,true)).join('\n')}
        </Group>
        <AnalogClock x="0" y="0" width="800" height="800">
${layers.map(clockHand).join('\n')}
        </AnalogClock>
    </Scene>
</WatchFace>
`;
