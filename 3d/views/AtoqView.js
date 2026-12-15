import {applyAtoqMaterials} from './AtoqMaterials.js?v=1900';
export function createAtoqView({T,scene,mat,ball,cyl,box,mesh,gold,red,dark}){
const hero=new T.Group();scene.add(hero);const body=new T.Group();hero.add(body);body.position.y=.88;
const cloth=new T.MeshStandardMaterial({color:0xe8d5ad,roughness:.92}),skin2=new T.MeshStandardMaterial({color:0xc58d62,roughness:.78}),hair2=mat(0x29211e),leather=mat(0x65422e);
function ell(rx,ry,rz,m,x,y,z,p){let o=ball(1,m,x,y,z,p);o.scale.set(rx,ry,rz);return o}
function contour(profile,m,p,depth=1,x=0,y=0,z=0){const g=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),32);const o=mesh(g,m,x,y,z,p);o.scale.z=depth;return o}
contour([[0,-.085],[.31,-.085],[.30,.01],[.275,.12],[.235,.24],[.24,.36],[.28,.49],[.26,.57],[.19,.63],[.115,.665],[0,.665]],cloth,body,.69);
contour([[.267,.12],[.278,.14],[.278,.20],[.255,.22]],leather,body,.74);box(.12,.09,.025,gold,0,.17,.208,body);
// Continuous tapered neck with a flared anatomical base.
const neckProfile=[[.142,.55],[.135,.59],[.104,.65],[.085,.70],[.081,.75],[.093,.79],[.108,.82]].map(([r,y])=>new T.Vector2(r,y));
const neck=mesh(new T.LatheGeometry(neckProfile,32),skin2,0,0,-.012,body);neck.scale.z=.83;
const collarProfile=[[.195,.565],[.174,.60],[.138,.64],[.117,.665]].map(([r,y])=>new T.Vector2(r,y));
const collar=mesh(new T.LatheGeometry(collarProfile,32),red,0,0,0,body);collar.scale.z=.87;
for(const side of [-1,1]){let shoulder=ell(.17,.10,.145,cloth,side*.18,.565,0,body);shoulder.rotation.z=-side*.28;}
const head=new T.Group();head.position.set(0,.87,-.005);body.add(head);// Continuous sculpted head surface, with integrated cheek and jaw contours.
const faceGeo=new T.SphereGeometry(1,48,32),fp=faceGeo.attributes.position;
for(let i=0;i<fp.count;i++){let x=fp.getX(i),y=fp.getY(i),z=fp.getZ(i);let front=Math.max(0,z);let jaw=y<0?1+.22*y:1-.05*y;let nose=.065*Math.exp(-Math.pow(x/.15,2)-Math.pow((y+.18)/.18,2))*front;let bridge=.025*Math.exp(-Math.pow(x/.12,2)-Math.pow((y-.04)/.35,2))*front;let socket=.012*Math.exp(-Math.pow((Math.abs(x)-.43)/.22,2)-Math.pow((y-.13)/.18,2))*front;let chin=.026*Math.exp(-Math.pow(x/.4,2)-Math.pow((y+.78)/.20,2))*front;fp.setXYZ(i,x*.211*jaw,y*.267,z*.193+nose+bridge-socket+chin);}
faceGeo.computeVertexNormals();
const faceMat=skin2.clone();faceMat.roughness=.86;faceMat.vertexColors=true;
const faceColors=[];const base=new T.Color(0xc58d62);
for(let i=0;i<fp.count;i++){const x=fp.getX(i),y=fp.getY(i),z=fp.getZ(i);const front=Math.max(0,z/.193);const cheekTint=Math.exp(-Math.pow((Math.abs(x)-.105)/.065,2)-Math.pow((y+.045)/.075,2))*front;const noseTint=Math.exp(-Math.pow(x/.05,2)-Math.pow((y+.045)/.06,2))*front;const c=base.clone();c.r+=.045*cheekTint+.025*noseTint;c.g-=.022*cheekTint;c.b-=.009*cheekTint;faceColors.push(c.r,c.g,c.b);}
faceGeo.setAttribute('color',new T.Float32BufferAttribute(faceColors,3));faceMat.color.set(0xffffff);mesh(faceGeo,faceMat,0,0,0,head);
const hairHighlight=mat(0x392b24),eyeWhite=mat(0xfff4df),iris=mat(0x513523),lip=mat(0x925c48),lid=mat(0xa56e50);
// Continuous hair cap with a shaped hairline and tapered swept locks.
const hg=new T.SphereGeometry(1,32,24,0,Math.PI*2,0,Math.PI*.62),hp=hg.attributes.position;
for(let i=0;i<hp.count;i++){let x=hp.getX(i),y=hp.getY(i),z=hp.getZ(i);hp.setXYZ(i,x*.211,y*.185+.087-(z<0?.105*(1-y):0),z*.201-.025);}
hg.computeVertexNormals();mesh(hg,hair2,0,0,0,head);
function hairLock(points,width,material){
 const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));const frames=curve.computeFrenetFrames(12,false),v=[],idx=[];
 for(let i=0;i<=12;i++){let t=i/12,p=curve.getPointAt(t),w=width*(.28+.72*Math.sin(Math.PI*(.12+.88*t)))*(1-.96*Math.pow(t,5));for(let j=0;j<8;j++){let a=j*Math.PI/4,q=p.clone().addScaledVector(frames.normals[i],Math.cos(a)*w).addScaledVector(frames.binormals[i],Math.sin(a)*w*.48);v.push(q.x,q.y,q.z);if(i<12){let k=i*8+j,l=i*8+(j+1)%8;idx.push(k,l,k+8,l,l+8,k+8);}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();mesh(g,material,0,0,0,head);
}
const facialEyes=[];
for(let side of [-1,1]){
 const eyeStart=head.children.length;
 ell(.029,.058,.030,skin2,side*.195,-.035,-.005,head);
 ell(.018,.036,.015,lid,side*.213,-.035,.011,head);
 let eye=ell(.049,.022,.014,eyeWhite,side*.085,.035,.168,head);eye.rotation.z=side*.10;
 ell(.020,.021,.009,iris,side*.085,.035,.180,head);ell(.009,.015,.006,hair2,side*.085,.035,.187,head);
 ell(.006,.006,.003,eyeWhite,side*.085-.007,.046,.193,head);
 let upper=ell(.051,.006,.012,hair2,side*.085,.053,.174,head);upper.rotation.z=side*.10;
 facialEyes.push(head.children.slice(eyeStart+2));
 let brow=ell(.052,.012,.014,hair2,side*.085,.088,.171,head);brow.rotation.z=side*.13;
 hairLock([[side*.13,.22,-.015],[side*.195,.12,.025],[side*.185,-.075,.015]],.048,hair2);
}

ell(.038,.003,.004,lip,0,-.127,.174,head);
for(let i=0;i<7;i++){let x=(i-3)*.052;hairLock([[x-.035,.255,.025],[x+.025,.218,.145],[x+.055,.125+Math.abs(x)*.12,.188]],.047,i%3===0?hairHighlight:hair2);}
contour([[.207,.108],[.213,.118],[.210,.143]],red,head,.96);box(.056,.036,.018,gold,0,.122,.211,head);
head.scale.set(.86,.86,.94);
const textileCanvas=document.createElement('canvas');textileCanvas.width=128;textileCanvas.height=256;const tc=textileCanvas.getContext('2d');tc.fillStyle='#f2e1bd';tc.fillRect(0,0,128,256);for(let y=0;y<256;y+=4){tc.fillStyle=y%8?'#e5d1aa':'#f6e9cc';tc.fillRect(0,y,128,1)}const textile=new T.CanvasTexture(textileCanvas);cloth.map=textile;cloth.needsUpdate=true;for(let side of [-1,1]){let strap=box(.045,.46,.025,leather,side*.12,.39,.19,body);strap.rotation.z=side*.37}for(let i=0;i<9;i++){let a=(i-4)*.24;let o=box(.035,.04,.018,gold,Math.sin(a)*.326,.16,Math.cos(a)*.326,body);o.rotation.y=a;o.rotation.z=Math.PI/4}const cape=new T.Group();cape.position.set(0,.59,-.105);body.add(cape);
const capeGeo=new T.PlaneGeometry(.72,.82,12,16);const cp=capeGeo.attributes.position;for(let i=0;i<cp.count;i++){let x=cp.getX(i),y=cp.getY(i);cp.setXYZ(i,x*(.72+(.41-y)*.38),y-.41,-.025-.018*Math.cos(x*18)-(.41-y)*.09)}capeGeo.computeVertexNormals();const capeCanvas=document.createElement('canvas');capeCanvas.width=256;capeCanvas.height=256;const cc=capeCanvas.getContext('2d');cc.fillStyle='#a6322b';cc.fillRect(0,0,256,256);for(let x=0;x<256;x+=4){cc.fillStyle=x%8?'#ad3930':'#962c27';cc.fillRect(x,0,1,256)}cc.fillStyle='#d9aa59';for(let x of [12,238])cc.fillRect(x,0,5,256);cc.fillRect(0,226,256,5);cc.fillRect(0,248,256,4);for(let x=12;x<256;x+=28){cc.save();cc.translate(x,239);cc.rotate(Math.PI/4);cc.fillRect(-6,-6,12,12);cc.fillStyle='#8c2d25';cc.fillRect(-3,-3,6,6);cc.restore();cc.fillStyle='#d9aa59'}const capeTexture=new T.CanvasTexture(capeCanvas);capeTexture.colorSpace=T.SRGBColorSpace;const capeMat=new T.MeshStandardMaterial({color:0xffffff,map:capeTexture,roughness:.88,side:T.DoubleSide});mesh(capeGeo,capeMat,0,0,0,cape);
for(const side of [-1,1]){let strap=ell(.055,.035,.155,red,side*.19,.605,.005,body);strap.rotation.x=.15;ell(.048,.048,.022,gold,side*.19,.57,.15,body);}
function limb(x,y,z,len,m,parent){let p=new T.Group();p.position.set(x,y,z);parent.add(p);contour([[0,-len-.018],[.055,-len],[.068,-len*.82],[.086,-len*.48],[.083,-len*.18],[.065,.015],[0,.035]],m,p,.88);return p}
const legs=[],arms=[];for(let x of [-.16,.16]){let thigh=limb(x,.08,0,.39,dark,body),shin=limb(0,-.39,0,.36,cloth,thigh);ell(.072,.077,.071,dark,0,-.37,0,thigh);for(let k=0;k<4;k++)cyl(.084,.084,.024,leather,0,-.07-k*.065,0,shin,16);ell(.077,.059,.151,leather,0,-.354,.065,shin);ell(.080,.018,.153,dark,0,-.402,.065,shin);for(let side of [-1,1]){let strap=box(.025,.19,.025,leather,side*.065,-.24,.065,shin);strap.rotation.z=side*.25}legs.push([thigh,shin]);let a=limb(x*1.9,.58,0,.29,skin2,body),b=limb(0,-.29,0,.24,skin2,a);ell(.112,.119,.109,cloth,0,-.045,0,a);cyl(.085,.075,.17,leather,0,-.13,0,b,16);cyl(.087,.087,.025,gold,0,-.06,0,b,16);ell(.062,.077,.049,skin2,0,-.245,0,b);for(let k=0;k<3;k++)box(.035,.035,.018,gold,0,-.09-k*.045,.082,b);arms.push([a,b])}
// Refined Atoq silhouette and woven armor; preserve animated joints.
body.scale.set(.86,1.12,.88);body.position.y=.99;
const bronzeDetail=mat(0x9b713c),wovenRed=mat(0x8c302b),wovenDark=mat(0x46372c);
for(let side of [-1,1]){let a=arms[side===-1?0:1][0],b=arms[side===-1?0:1][1];let plate=mesh(new T.SphereGeometry(1,16,10),bronzeDetail,0,-.025,.045,a);plate.scale.set(.113,.085,.095);for(let k=0;k<3;k++){let o=box(.13,.045,.025,wovenDark,0,-.10-k*.05,.083,b);o.rotation.z=side*.15}let shin=legs[side===-1?0:1][1];let guard=box(.12,.21,.035,bronzeDetail,0,-.19,.085,shin);guard.rotation.z=side*.04;}
for(let k=0;k<7;k++){let o=box(.052,.052,.022,k%2?gold:wovenRed,(k-3)*.065,.26,.205,body);o.rotation.z=Math.PI/4}
for(let side of [-1,1]){let panel=box(.10,.24,.035,wovenRed,side*.19,.04,.22,body);panel.rotation.z=side*.12;for(let k=0;k<3;k++)box(.075,.018,.012,gold,side*.19,.10-k*.06,.245,body)}

// Sculpted facial planes and textile detailing.
const cheekMat=mat(0xb67d54),hairRidge=mat(0x392b24);
for(const side of [-1,1]){
 for(let k=0;k<4;k++){let x=side*(.08+k*.032);hairLock([[x,.22,-.08],[x,.09,-.18],[x*.85,-.13,-.12]],.043,k%2?hair2:hairRidge);}
 let fore=arms[side<0?0:1][1];for(let k=0;k<4;k++)ell(.018,.043,.021,skin2,(k-1.5)*.031,-.29,.035,fore);
}
for(let k=0;k<9;k++){let stitch=box(.018,.018,.014,gold,(k-4)*.055,.48,.174,body);stitch.rotation.z=Math.PI/4;}
// Woven tunic edging and shaped forearm guards.
for(let side of [-1,1]){
 const fore=arms[side<0?0:1][1];
 let guard=ell(.082,.095,.039,bronzeDetail,0,-.14,.075,fore);guard.rotation.z=side*.08;
 for(let k=0;k<3;k++)box(.095,.012,.018,gold,0,-.09-k*.045,.105,fore);
}
contour([[.31,-.085],[.309,-.065],[.306,-.045]],wovenRed,body,.69);
applyAtoqMaterials(T,{cloth,skin:skin2,leather,hair:hair2,bronze:bronzeDetail});
faceMat.bumpMap=skin2.bumpMap;faceMat.bumpScale=.008;faceMat.needsUpdate=true;
const eyeRest=facialEyes.map(group=>group.map(o=>o.scale.y));
function animateFace(time,attacking){const cycle=time%4.7;const blink=cycle<.15?Math.sin(cycle/.15*Math.PI):0;facialEyes.forEach((group,i)=>group.forEach((o,k)=>{o.scale.y=eyeRest[i][k]*(1-.94*blink)*(attacking?.83:1)}));}
return {hero,body,skin2,hair2,ell,head,cape,cp,limb,legs,arms,animateFace};
}
