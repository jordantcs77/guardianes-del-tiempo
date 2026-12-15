export function meleeReach(kind,combo){return (kind==='boss'?2.95:kind==='chief'?2.75:2.45)+(combo===2?.15:0)}
export function inMeleeRange(hero,target,kind,combo){
const dx=target.x-hero.position.x,dz=target.z-hero.position.z,d=Math.hypot(dx,dz);
return d<=meleeReach(kind,combo)&&(d<.1||(dx*Math.sin(hero.rotation.y)+dz*Math.cos(hero.rotation.y))/d>.05);
}
