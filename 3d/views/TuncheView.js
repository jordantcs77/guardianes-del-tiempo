export function createTuncheView({T,torso,bm,bossArms,bossEye,mesh,cyl,box,gold}){
const tuncheVisual=new T.Group();torso.add(tuncheVisual);
const ivory=new T.MeshStandardMaterial({color:0xe6d6bc,roughness:.64}),maneMat=new T.MeshStandardMaterial({color:0xc9c0e8,roughness:.85}),hornMat=new T.MeshStandardMaterial({color:0x725034,roughness:.8}),ritualMat=new T.MeshStandardMaterial({color:0x8c2948,roughness:.9});
function tapered(points,radii,material,parent){for(let i=0;i<points.length-1;i++){let a=new T.Vector3(...points[i]),b=new T.Vector3(...points[i+1]),d=b.clone().sub(a),m=a.clone().add(b).multiplyScalar(.5);let o=mesh(new T.CylinderGeometry(radii[i+1],radii[i],d.length(),12),material,m.x,m.y,m.z,parent);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());}}
const tuncheLegs=[],tuncheLocks=[];
for(let side of [-1,1]){
let leg=new T.Group();leg.position.set(side*.28,.85,0);tuncheVisual.add(leg);tuncheLegs.push(leg);
tapered([[0,0,0],[side*.30,-.33,.20],[side*.35,-.63,-.08],[side*.40,-.80,.20]],[.23,.18,.12,.14],bm,leg);
for(let k=0;k<3;k++)tapered([[side*.40+(k-1)*.12,-.78,.20],[side*.40+(k-1)*.12,-.80,.39],[side*.40+(k-1)*.12,-.84,.47]],[.07,.045,.002],ivory,leg);
tapered([[side*.23,2.77,.02],[side*.38,3.05,-.02],[side*.53,3.38,-.13],[side*.46,3.66,-.24]],[.17,.13,.07,.003],hornMat,tuncheVisual);
for(let k=0;k<3;k++){let x=side*.45+(k-1)*.12;tapered([[x,-1.16,.25],[x,-1.40,.39],[x+side*.03,-1.63,.52]],[.07,.05,.002],ivory,bossArms[side===-1?0:1]);}
for(let k=0;k<7;k++){let lock=new T.Group();lock.position.set(side*(.17+k*.075),2.68-k*.055,-.12);tuncheVisual.add(lock);tuncheLocks.push(lock);tapered([[0,0,0],[side*.22,-.18,-.22],[side*.40,-.42,-.38],[side*.46,-.76,-.52]],[.16,.14,.075,.002],maneMat,lock);}
let mask=mesh(new T.SphereGeometry(1,24,16),ivory,side*.13,2.58,.30,tuncheVisual);mask.scale.set(.17,.23,.13);
let eye=mesh(new T.SphereGeometry(.075,12,8),bossEye,side*.14,2.65,.425,tuncheVisual);eye.scale.set(1,.45,.55);
let bell=cyl(.055,.11,.15,gold,side*.15,2.12,.39,tuncheVisual,16);
}
const snout=mesh(new T.SphereGeometry(1,24,16),ivory,0,2.43,.45,tuncheVisual);snout.scale.set(.16,.13,.23);
const tuncheCloth=box(.43,.72,.055,ritualMat,0,.68,.30,tuncheVisual);for(let k=0;k<3;k++){let o=box(.14,.14,.025,gold,0,.85-k*.19,.34,tuncheVisual);o.rotation.z=Math.PI/4;}

// Angular cheekbones, recessed eye sockets and layered mane.
const boneShadow=new T.MeshStandardMaterial({color:0x766775,roughness:.9});
for(const side of [-1,1]){
 let brow=mesh(new T.DodecahedronGeometry(1,0),ivory,side*.145,2.72,.40,tuncheVisual);brow.scale.set(.16,.055,.095);brow.rotation.z=-side*.35;
 let socket=mesh(new T.SphereGeometry(1,12,8),boneShadow,side*.14,2.65,.395,tuncheVisual);socket.scale.set(.105,.063,.045);
 for(let k=0;k<3;k++){tapered([[side*(.19+k*.04),2.52-k*.06,.34],[side*(.28+k*.04),2.40-k*.06,.37],[side*(.22+k*.04),2.30-k*.06,.42]],[.055,.035,.002],ivory,tuncheVisual);}
 for(let k=0;k<4;k++){let lock=new T.Group();lock.position.set(side*(.35+k*.09),2.34-k*.13,-.18);tuncheVisual.add(lock);tuncheLocks.push(lock);tapered([[0,0,0],[side*.18,-.22,-.12],[side*.23,-.55,-.25]],[.13,.085,.002],maneMat,lock);}
}

return {tuncheVisual,tuncheLegs,tuncheLocks,tuncheCloth};
}
