export function createEnemyViews({T,scene,ell,ball,mesh,box,mat,gold}){
const enemies=[];for(let [x,z] of [[-1.5,31],[1.5,35],[-1.5,46],[2,83],[-2,90],[2,97],[0,103]]){let p=new T.Group();scene.add(p);p.position.set(x,0,z);let m=new T.MeshStandardMaterial({color:0x343047,emissive:0x302044,emissiveIntensity:.5});const torso=new T.LatheGeometry([[0,.36],[.17,.39],[.21,.57],[.23,.78],[.32,.99],[.27,1.10],[.13,1.20],[0,1.23]].map(([r,y])=>new T.Vector2(r,y)),24);mesh(torso,m,0,0,0,p).scale.z=.77;ell(.205,.22,.23,m,0,1.25,.045,p);ell(.16,.095,.18,m,0,1.15,.15,p);const spirit=new T.Group();p.add(spirit);const glow=new T.MeshBasicMaterial({color:0xffcb70});const violet=new T.MeshStandardMaterial({color:0x704b86,emissive:0x673c85,emissiveIntensity:.65});for(let side of [-1,1]){let eye=ell(.065,.035,.028,glow,side*.09,1.24,.23,spirit);eye.rotation.z=side*.2;let horn=mesh(new T.ConeGeometry(.09,.32,7),m,side*.15,1.48,-.025,spirit);horn.rotation.z=-side*.4;let arm=ell(.105,.32,.115,m,side*.32,.77,.04,spirit);arm.rotation.z=side*.35;for(let k=0;k<3;k++){let claw=mesh(new T.ConeGeometry(.035,.18,6),violet,side*.38+(k-1)*.065,.43,.13,spirit);claw.rotation.x=Math.PI}}ell(.075,.13,.035,violet,0,.83,.28,spirit);let temple=z>77,chief=z===103,max=chief?150:temple?75:50;if(temple){m.color.set(0x756b53);m.emissive.set(0x554322);violet.color.set(0xc8a35b);box(.48,.16,.38,gold,0,.95,0,spirit);if(chief)p.scale.setScalar(1.55)}const walkLegs=[];const boneDetail=mat(temple?0xc7a56a:0xb7a99a),ridgeDetail=mat(temple?0x544a39:0x4c365e);
for(let side of [-1,1]){let leg=new T.Group();leg.position.set(side*.17,.48,0);spirit.add(leg);walkLegs.push(leg);let thigh=ell(.115,.23,.12,m,0,-.12,0,leg);thigh.rotation.z=side*.18;let shin=ell(.085,.19,.09,ridgeDetail,side*.05,-.34,.045,leg);shin.rotation.z=-side*.12;ell(.105,.065,.16,m,side*.05,-.405,.11,leg);let shoulder=mesh(new T.SphereGeometry(1,16,12),ridgeDetail,side*.29,1.02,0,spirit);shoulder.scale.set(.16,.14,.16);let jaw=ell(.085,.14,.08,boneDetail,side*.12,1.19,.19,spirit);jaw.rotation.z=side*.24;for(let k=0;k<3;k++){let fang=mesh(new T.ConeGeometry(.025,.11,5),boneDetail,side*(.04+k*.045),1.11,.23,spirit);fang.rotation.x=Math.PI;}for(let k=0;k<3;k++){let spike=mesh(new T.ConeGeometry(.055,.22,5),ridgeDetail,side*.27,.94-k*.16,-.12,spirit);spike.rotation.z=-side*.9;}}
for(let k=0;k<4;k++){let plate=box(.24-k*.035,.065,.04,temple?boneDetail:ridgeDetail,0,.99-k*.11,.23,spirit);plate.rotation.z=(k%2?.05:-.05)}
// Distinct forest creatures and carved temple guardians.
m.roughness=.92;m.emissiveIntensity=temple?.12:.24;
if(temple){ridgeDetail.roughness=.85;boneDetail.metalness=.35;boneDetail.roughness=.58;
for(let side of [-1,1]){for(let k=0;k<3;k++){let band=box(.12,.035,.035,boneDetail,side*.05,-.31+k*.055,.13,walkLegs[side<0?0:1]);band.rotation.z=side*.12;}let crest=box(.075,.23,.05,boneDetail,side*.16,1.38,.19,spirit);crest.rotation.z=side*.22;}
let emblem=box(.13,.13,.045,gold,0,.95,.25,spirit);emblem.rotation.z=Math.PI/4;
}else{
for(let side of [-1,1]){let brow=ell(.09,.035,.055,ridgeDetail,side*.09,1.29,.21,spirit);brow.rotation.z=-side*.28;
for(let k=0;k<4;k++){let spine=mesh(new T.ConeGeometry(.065,.24,6),ridgeDetail,side*.15,1.12-k*.18,-.20,spirit);spine.rotation.x=-1.1;spine.rotation.z=side*.25;}
for(let k=0;k<3;k++){let toe=mesh(new T.ConeGeometry(.025,.105,6),boneDetail,side*.05+(k-1)*.055,-.41,.24,walkLegs[side<0?0:1]);toe.rotation.x=Math.PI/2;}
}
}
enemies.push({p,hp:max,max,temple,chief,cool:0,x,z,spirit,glow,walkLegs})}
return enemies;
}
