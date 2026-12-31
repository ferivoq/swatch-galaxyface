export const seq = (n, fn) => Array.from({length: n}, (_,i) => fn(i)).join('\n');
export const group = (transform, content) => `<g transform="${transform}">${content}</g>`;
export const translate = (x,y,content) => group(`translate(${x} ${y})`, content);
export const rotate = (a,content) => group(`rotate(${a})`,content);
export const circle = (r,fill,props = '') => `<circle r="${r}" fill="${fill}" ${props}/>`;
export const ring = (r,color,width,opacity=1) => circle(r,'none',`stroke="${color}" stroke-width="${width}" opacity="${opacity}"`);
export const stroke = (rotation,start,end,width,color,opacity=1) =>
  `<path transform="rotate(${rotation})" d="M0 ${-start} V${-end}" stroke="${color}" stroke-width="${width}" opacity="${opacity}"/>`;

function gradient(type,id,options,stops) {
  const tag = type + 'Gradient';
  const content = stops.map(([percent,color,alpha=1]) =>
    `<stop offset="${percent}%" stop-color="#${color}" stop-opacity="${alpha}"/>`).join('');
  return `<${tag} id="${id}" ${options}>${content}</${tag}>`;
}
const linear = (id,stops,dir='x2="0" y2="1"') => gradient('linear', id, dir, stops);
const radial = (id,stops,options='') => gradient('radial', id, options, stops);
const across = 'x2="1" y2="0"';

// Directional reflections off the mint ceramic, polished inner ring and crystal.
export const dialMaterials = [
  linear('ceramic', [[0,'e7f6e1'],[21,'c5dabe'],[46,'c8e4c4'],[65,'a8c8a9'],[92,'8faa8e'],[100,'748c76']], 'x1=".31" x2=".68" y2="1"'),
  radial('edge', [[97.5,'f4fff1',0],[98.2,'667866',.73],[98.6,'ffffff',.12],[99.3,'edffe7',.25],[100,'597b60',.75]]),
  linear('bezel', [[0,'263246'],[24,'2b3b4e'],[55,'243446'],[85,'202f41'],[100,'1c293c']]),
  radial('innerBevel', [[82,'000815',1],[85,'050c1b',.72],[89,'000919',.15],[95,'04101c',0],[99.55,'000712',.06],[100,'091521',.55]], 'cy=".515" r=".51"'),
  linear('rim', [[0,'7e8f91'],[14,'486967'],[38,'a6c29d'],[56,'73957b'],[74,'577765'],[95,'e3f7de'],[100,'dcead4']]),
  radial('crystal', [[88.3,'070e1b'],[89.6,'030815'],[90.2,'0e131b'],[90.65,'717b71'],[91.3,'262d34'],[92.3,'0a131c'],[94,'050919'],[95.8,'020619'],[97.9,'070e1a'],[99.2,'203437'],[100,'91b39b']]),
  radial('specular', [[88,'354157',0],[89.7,'4b5369',.7],[90.65,'a4a4b8'],[91.45,'fffaff'],[92,'ece7ed'],[92.8,'cdcbd5'],[94.5,'ccc8d1'],[96.1,'eef0f4'],[98.4,'dbdee1'],[99.4,'aab1b4'],[100,'3d5561']]),
  linear('gloss', [[0,'ffffff'],[4,'ffffff',.94],[10,'ffffff',.55],[17,'ffffff',.13],[27,'ffffff',0],[72,'ffffff',0],[85,'ffffff',.04],[94,'ffffff',.24],[99,'ffffff',.76],[100,'ffffff',.95]]),
  '<mask id="shine"><circle r="336" fill="url(#gloss)"/></mask>',
  linear('enamel', [[0,'1a2532'],[12,'253344'],[26,'263747'],[43,'1c2b37'],[62,'1e2e39'],[86,'1c2934'],[100,'16222d']]),
  radial('falloff', [[59,'030d19',0],[81,'0a1623',.04],[94,'060e19',.14],[99,'010916',.43],[100,'000710',.65]]),
  linear('baton', [[0,'8b939c'],[7,'d8dfe4'],[19,'fff'],[38,'f4f7fb'],[73,'e6ebef'],[92,'bfc6ce'],[100,'757f8c']], across),
  linear('porcelain', [[0,'bfc6cd'],[21,'d7dce0'],[63,'eceff3'],[91,'f6f7f9'],[100,'ffffff']]),
  radial('sunken', [[0,'edf2f6'],[10,'e2e9ee'],[53,'d7dfe5'],[84,'d6dee4'],[98,'cad2d9'],[100,'a5b1b8']]),
  radial('axleShadow', [[0,'030711',.7],[44,'03131e',.33],[100,'020b11',0]]),
  radial('registerShadow', [[70,'1e2836',0],[90,'101928',.19],[100,'132029',0]]),
  linear('glassLight', [[0,'b2baca',.5],[3,'abb7c8',.22],[10,'8b9eb6',.06],[28,'a5b5c5',0],[98,'e2edfa',0],[100,'ffffff',.045]]),
].join('\n');

export const handMaterials = [
  linear('steel', [[0,'848c9b'],[6,'ced5de'],[16,'fdfbf9'],[41,'eef0f3'],[76,'e2e6ef'],[91,'cdd4db'],[100,'989fa9']], across),
  linear('lume', [[0,'949ea6'],[9,'c5cdd1'],[22,'dee3e3'],[62,'eff4ee'],[96,'f0f3ef'],[100,'d8dee0']],across),
  linear('copper', [[0,'521d13'],[10,'8a3c27'],[30,'843320'],[58,'702815'],[91,'652315'],[100,'401812']],across),
  linear('axle', [[0,'ffffff'],[29,'e1e4eb'],[59,'dbe1e6'],[82,'929ca5'],[100,'414d55']], 'x2=".42" y2="1"'),
  linear('pin', [[0,'423831'],[17,'f5f6df'],[38,'bab8a6'],[47,'6d7069'],[59,'1d272c'],[76,'0c1416'],[100,'5c6058']]),
  radial('shadow', [[0,'010610',.85],[35,'030a11',.59],[60,'000614',.32],[97,'02091a',0]]),
  '<filter id="shade" x="-100%" y="-70%" width="300%" height="240%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="3.3"/></filter>',
].join('\n');
