export function stepEnemy({n,enemies,hero,dt,blocked,active,onHit}){
const dx=hero.position.x-n.p.position.x,dz=hero.position.z-n.p.position.z,d=Math.hypot(dx,dz);
n.action=n.action||'chase';n.clock=(n.clock||0)+dt;
if(n.action==='warn'){
 const p=Math.min(1,n.clock/.48);n.spirit.rotation.x=-.35*p;n.glow.color.set(0xff6540);
 if(p>=1){n.action='strike';n.clock=0;if(d<1.65&&active<0&&(dx*Math.sin(n.p.rotation.y)+dz*Math.cos(n.p.rotation.y))/Math.max(d,.01)>.35)onHit(n.temple?12:10);}
}else if(n.action==='strike'){
 n.spirit.rotation.x=.45*Math.max(0,1-n.clock/.18);
 if(n.clock>=.18){n.action='recover';n.clock=0;}
}else if(n.action==='recover'){
 n.spirit.rotation.x=0;n.glow.color.set(0xffcb70);
 if(n.clock>=.85){n.action='chase';n.clock=0;}
}else{
 n.spirit.rotation.x=0;n.glow.color.set(0xffcb70);
 if(d<5&&d>1.4){let nx=n.p.position.x+dx/d*dt*1.15,nz=n.p.position.z+dz/d*dt*1.15;if(!blocked(nx,nz)&&!enemies.some(o=>o!==n&&o.hp>0&&Math.hypot(nx-o.p.position.x,nz-o.p.position.z)<.8))n.p.position.set(nx,0,nz);}
 if(d<5)n.p.rotation.y=Math.atan2(dx,dz);
 if(d<1.55&&active<0){n.action='warn';n.clock=0;}
}
}
