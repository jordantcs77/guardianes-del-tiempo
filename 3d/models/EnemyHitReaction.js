export function markEnemyHit(n,hero,ranged=false){
 n.hitClock=.22;const dx=n.p.position.x-hero.position.x,dz=n.p.position.z-hero.position.z,d=Math.hypot(dx,dz)||1;
 n.hitX=dx/d*(ranged?1.2:2.8);n.hitZ=dz/d*(ranged?1.2:2.8);
 if(!n.chief&&n.action==='warn'){n.action='recover';n.clock=0;}
}
export function stepEnemyHit(n,dt,blocked,enemies,hero){
 if(!(n.hitClock>0))return false;
 n.hitClock=Math.max(0,n.hitClock-dt);
 const f=n.hitClock/.22;
 if(!n.chief){
 const x=n.p.position.x+n.hitX*dt*f,z=n.p.position.z+n.hitZ*dt*f;
 if(!blocked(x,z)&&Math.hypot(x-hero.position.x,z-hero.position.z)>.8&&!enemies.some(o=>o!==n&&o.hp>0&&Math.hypot(x-o.p.position.x,z-o.p.position.z)<.8))n.p.position.set(x,0,z);
 n.spirit.rotation.z=.22*Math.sin(f*Math.PI);
 }
 n.glow.color.set(n.hitClock>0?0xffffff:0xffcb70);
 if(n.hitClock===0)n.spirit.rotation.z=0;
 return n.hitClock>0&&!n.chief;
}
