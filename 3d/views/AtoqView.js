import {applyAtoqMaterials} from './AtoqMaterials.js?v=1900';
export function createAtoqView({T,scene,mat,ball,cyl,box,mesh,gold,red,dark}){
const hero=new T.Group();scene.add(hero);const body=new T.Group();hero.add(body);body.position.y=.88;
const cloth=new T.MeshStandardMaterial({color:0xe8d5ad,roughness:.92}),skin2=new T.MeshStandardMaterial({color:0xc58d62,roughness:.78}),hair2=mat(0x29211e),leather=mat(0x65422e);
function ell(rx,ry,rz,m,x,y,z,p){let o=ball(1,m,x,y,z,p);o.scale.set(rx,ry,rz);return o}
ell(.265,.33,.175,cloth,0,.35,0,body);cyl(.23,.29,.28,cloth,0,.19,0,body,24);cyl(.285,.34,.23,cloth,0,.05,0,body,32);cyl(.30,.30,.09,leather,0,.16,0,body,32);box(.14,.12,.045,gold,0,.16,.33,body);
// Continuous tapered neck with a flared anatomical base.
const neckProfile=[[.142,.55],[.135,.59],[.104,.65],[.085,.70],[.081,.75],[.093,.79],[.108,.82]].map(([r,y])=>new T.Vector2(r,y));
const neck=mesh(new T.LatheGeometry(neckProfile,32),skin2,0,0,-.012,body);neck.scale.z=.83;
const collarProfile=[[.195,.565],[.174,.60],[.138,.64],[.117,.665]].map(([r,y])=>new T.Vector2(r,y));
const collar=mesh(new T.LatheGeometry(collarProfile,32),red,0,0,0,body);collar.scale.z=.87;
for(const side of [-1,1]){let shoulder=ell(.17,.10,.145,cloth,side*.18,.565,0,body);shoulder.rotation.z=-side*.28;}
const head=new T.Group();head.position.set(0,.96,-.005);body.add(head);// Continuous sculpted head surface, with integrated cheek and jaw contours.
const faceGeo=new T.SphereGeometry(1,48,32),fp=faceGeo.attributes.position;
for(let i=0;i<fp.count;i++){let x=fp.getX(i),y=fp.getY(i),z=fp.getZ(i);let jaw=y<0?1+.34*y:1-.045*y;let cheek=1+.045*Math.exp(-Math.pow((y+.12)*5,2));let front=Math.max(0,z);let eyeDip=.019*Math.exp(-Math.pow((Math.abs(x)-.43)*5,2)-Math.pow((y-.13)*8,2))*front;fp.setXYZ(i,x*.211*jaw*cheek,y*.282,z*.193-eyeDip);}
faceGeo.computeVertexNormals();
const faceMat=skin2.clone();faceMat.roughness=.86;faceMat.vertexColors=true;
const faceColors=[];const base=new T.Color(0xc58d62);
for(let i=0;i<fp.count;i++){const x=fp.getX(i),y=fp.getY(i),z=fp.getZ(i);const front=Math.max(0,z/.193);const cheekTint=Math.exp(-Math.pow((Math.abs(x)-.105)/.065,2)-Math.pow((y+.045)/.075,2))*front;const noseTint=Math.exp(-Math.pow(x/.05,2)-Math.pow((y+.045)/.06,2))*front;const c=base.clone();c.r+=.045*cheekTint+.025*noseTint;c.g-=.022*cheekTint;c.b-=.009*cheekTint;faceColors.push(c.r,c.g,c.b);}
faceGeo.setAttribute('color',new T.Float32BufferAttribute(faceColors,3));faceMat.color.set(0xffffff);mesh(faceGeo,faceMat,0,0,0,head);
const hairHighlight=mat(0x392b24),eyeWhite=mat(0xfff4df),iris=mat(0x513523),lip=mat(0x925c48),lid=mat(0xa56e50);
ell(.211,.143,.199,hair2,0,.151,-.023,head);ell(.193,.207,.095,hair2,0,.045,-.14,head);
const facialEyes=[];
for(let side of [-1,1]){
 const eyeStart=head.children.length;
 ell(.029,.058,.030,skin2,side*.195,-.035,-.005,head);
 ell(.018,.036,.015,lid,side*.213,-.035,.011,head);
 let eye=ell(.049,.022,.014,eyeWhite,side*.085,.035,.178,head);eye.rotation.z=side*.10;
 ell(.020,.021,.009,iris,side*.085,.035,.194,head);ell(.009,.015,.006,hair2,side*.085,.035,.204,head);
 ell(.006,.006,.003,eyeWhite,side*.085-.007,.046,.211,head);
 let upper=ell(.051,.006,.012,hair2,side*.085,.053,.181,head);upper.rotation.z=side*.10;
 facialEyes.push(head.children.slice(eyeStart+2));
 let brow=ell(.052,.012,.014,hair2,side*.085,.088,.178,head);brow.rotation.z=side*.13;
 let lock=ell(.038,.126,.051,hair2,side*.183,.079,.012,head);lock.rotation.z=side*.15;
}
ell(.021,.058,.024,skin2,0,-.017,.181,head);ell(.025,.019,.024,skin2,0,-.064,.198,head);
for(let side of [-1,1])ell(.014,.013,.018,skin2,side*.023,-.075,.201,head);
ell(.048,.006,.009,lip,0,-.127,.174,head);ell(.035,.008,.009,skin2,0,-.139,.172,head);
for(let i=0;i<8;i++){let u=(i-3.5)/4;let lock=ell(.043,.10,.055,i%3===0?hairHighlight:hair2,u*.17,.213-Math.abs(u)*.035,.085,head);lock.rotation.z=-.65;lock.rotation.x=-.35;}
cyl(.210,.209,.032,red,0,.122,0,head,32);box(.056,.036,.018,gold,0,.122,.211,head);
head.scale.set(.86,1.00,.92);
const textileCanvas=document.createElement('canvas');textileCanvas.width=128;textileCanvas.height=256;const tc=textileCanvas.getContext('2d');tc.fillStyle='#f2e1bd';tc.fillRect(0,0,128,256);for(let y=0;y<256;y+=4){tc.fillStyle=y%8?'#e5d1aa':'#f6e9cc';tc.fillRect(0,y,128,1)}const textile=new T.CanvasTexture(textileCanvas);cloth.map=textile;cloth.needsUpdate=true;for(let side of [-1,1]){let strap=box(.045,.46,.025,leather,side*.12,.39,.19,body);strap.rotation.z=side*.37}for(let i=0;i<9;i++){let a=(i-4)*.24;let o=box(.035,.04,.018,gold,Math.sin(a)*.326,.16,Math.cos(a)*.326,body);o.rotation.y=a;o.rotation.z=Math.PI/4}const cape=new T.Group();cape.position.set(0,.64,-.23);body.add(cape);
const capeGeo=new T.PlaneGeometry(.72,.82,12,16);const cp=capeGeo.attributes.position;for(let i=0;i<cp.count;i++){let x=cp.getX(i),y=cp.getY(i);cp.setXYZ(i,x*(.83+(.41-y)*.35),y-.39,-.055-.06*Math.cos(x*18)-(.41-y)*.12)}capeGeo.computeVertexNormals();const capeCanvas=document.createElement('canvas');capeCanvas.width=256;capeCanvas.height=256;const cc=capeCanvas.getContext('2d');cc.fillStyle='#a6322b';cc.fillRect(0,0,256,256);for(let x=0;x<256;x+=4){cc.fillStyle=x%8?'#ad3930':'#962c27';cc.fillRect(x,0,1,256)}cc.fillStyle='#d9aa59';for(let x of [12,238])cc.fillRect(x,0,5,256);cc.fillRect(0,226,256,5);cc.fillRect(0,248,256,4);for(let x=12;x<256;x+=28){cc.save();cc.translate(x,239);cc.rotate(Math.PI/4);cc.fillRect(-6,-6,12,12);cc.fillStyle='#8c2d25';cc.fillRect(-3,-3,6,6);cc.restore();cc.fillStyle='#d9aa59'}const capeTexture=new T.CanvasTexture(capeCanvas);capeTexture.colorSpace=T.SRGBColorSpace;const capeMat=new T.MeshStandardMaterial({color:0xffffff,map:capeTexture,roughness:.88,side:T.DoubleSide});mesh(capeGeo,capeMat,0,0,0,cape);let trim=box(.77,.045,.035,gold,0,-.77,-.16,cape);for(let i=0;i<7;i++){let o=box(.046,.046,.025,gold,-.29+i*.097,-.69,-.17,cape);o.rotation.z=Math.PI/4}
ell(.075,.075,.035,gold,-.22,.57,.23,body);ell(.075,.075,.035,gold,.22,.57,.23,body);
function limb(x,y,z,len,m,parent){let p=new T.Group();p.position.set(x,y,z);parent.add(p);cyl(.095,.075,len,m,0,-len/2,0,p,16);return p}
const legs=[],arms=[];for(let x of [-.16,.16]){let thigh=limb(x,.08,0,.39,dark,body),shin=limb(0,-.39,0,.36,cloth,thigh);ell(.10,.10,.10,dark,0,-.37,0,thigh);for(let k=0;k<4;k++)cyl(.084,.084,.024,leather,0,-.07-k*.065,0,shin,16);ell(.09,.085,.165,leather,0,-.34,.055,shin);ell(.093,.027,.165,dark,0,-.403,.055,shin);for(let side of [-1,1]){let strap=box(.025,.19,.025,leather,side*.065,-.24,.065,shin);strap.rotation.z=side*.25}legs.push([thigh,shin]);let a=limb(x*1.9,.58,0,.29,skin2,body),b=limb(0,-.29,0,.24,skin2,a);ell(.112,.119,.109,cloth,0,-.045,0,a);cyl(.085,.075,.17,leather,0,-.13,0,b,16);cyl(.087,.087,.025,gold,0,-.06,0,b,16);ell(.062,.077,.049,skin2,0,-.245,0,b);for(let k=0;k<3;k++)box(.035,.035,.018,gold,0,-.09-k*.045,.082,b);arms.push([a,b])}
// Refined Atoq silhouette and woven armor; preserve animated joints.
body.scale.set(.86,1.12,.88);body.position.y=.99;
const bronzeDetail=mat(0x9b713c),wovenRed=mat(0x8c302b),wovenDark=mat(0x46372c);
for(let side of [-1,1]){let a=arms[side===-1?0:1][0],b=arms[side===-1?0:1][1];let plate=mesh(new T.DodecahedronGeometry(1,0),bronzeDetail,0,-.025,.045,a);plate.scale.set(.135,.11,.12);for(let k=0;k<3;k++){let o=box(.13,.045,.025,wovenDark,0,-.10-k*.05,.083,b);o.rotation.z=side*.15}let shin=legs[side===-1?0:1][1];let guard=box(.12,.21,.035,bronzeDetail,0,-.19,.085,shin);guard.rotation.z=side*.04;}
for(let k=0;k<7;k++){let o=box(.052,.052,.022,k%2?gold:wovenRed,(k-3)*.065,.26,.205,body);o.rotation.z=Math.PI/4}
for(let side of [-1,1]){let panel=box(.10,.24,.035,wovenRed,side*.19,.04,.22,body);panel.rotation.z=side*.12;for(let k=0;k<3;k++)box(.075,.018,.012,gold,side*.19,.10-k*.06,.245,body)}

// Sculpted facial planes and textile detailing.
const cheekMat=mat(0xb67d54),hairRidge=mat(0x392b24);
for(const side of [-1,1]){
 for(let k=0;k<5;k++){let lock=ell(.025,.115,.032,hairRidge,side*(.17+k*.011),.11-k*.024,-.08,head);lock.rotation.z=side*.24;}
 let fore=arms[side<0?0:1][1];for(let k=0;k<4;k++)ell(.018,.043,.021,skin2,(k-1.5)*.031,-.29,.035,fore);
}
for(let k=0;k<9;k++){let stitch=box(.018,.018,.014,gold,(k-4)*.055,.48,.174,body);stitch.rotation.z=Math.PI/4;}
// Woven tunic edging and shaped forearm guards.
for(let side of [-1,1]){
 const fore=arms[side<0?0:1][1];
 let guard=ell(.082,.095,.039,bronzeDetail,0,-.14,.075,fore);guard.rotation.z=side*.08;
 for(let k=0;k<3;k++)box(.095,.012,.018,gold,0,-.09-k*.045,.105,fore);
}
for(let i=0;i<16;i++){let a=i*Math.PI/8;let trim=box(.042,.035,.018,i%2?wovenRed:gold,Math.sin(a)*.326,-.055,Math.cos(a)*.326,body);trim.rotation.y=a;}
applyAtoqMaterials(T,{cloth,skin:skin2,leather,hair:hair2,bronze:bronzeDetail});
faceMat.bumpMap=skin2.bumpMap;faceMat.bumpScale=.008;faceMat.needsUpdate=true;
const eyeRest=facialEyes.map(group=>group.map(o=>o.scale.y));
function animateFace(time,attacking){const cycle=time%4.7;const blink=cycle<.15?Math.sin(cycle/.15*Math.PI):0;facialEyes.forEach((group,i)=>group.forEach((o,k)=>{o.scale.y=eyeRest[i][k]*(1-.94*blink)*(attacking?.83:1)}));}
return {hero,body,skin2,hair2,ell,head,cape,cp,limb,legs,arms,animateFace};
}
