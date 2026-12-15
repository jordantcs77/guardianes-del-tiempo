export function animateTuncheArms({T,arms,state,attack,clock,now,dt,phase}){
const clamp=x=>Math.max(0,Math.min(1,x));
arms.forEach((arm,i)=>{
 const side=i===0?-1:1,wind=clamp(clock/1.05),p=clamp(clock/.35),rec=1-clamp(clock/.65);
 let x=.12*Math.sin(now*.004+i*Math.PI),z=side*.08,y=.06*Math.sin(now*.003+i);
 if(state==='chase'){x=.26*Math.sin(now*.008+i*Math.PI);z=side*.22;}
 if(state==='warn'){const lead=attack!==0||i===(phase%2);x=lead?-(attack===2?2.35:1.5)*wind:-.35*wind;z=side*(.15+.55*wind);y=side*.35*wind;}
 if(state==='strike'){if(attack===0){const lead=i===phase%2;x=lead?-1.1+2.5*Math.sin(p*Math.PI*.85):.25*Math.sin(p*Math.PI);z=side*(lead?.8*(1-p):.18);y=lead?side*.65*Math.sin(p*Math.PI):0;}else if(attack===1){const q=clamp(p*1.6-i*.6);x=-1.2+2.6*Math.sin(q*Math.PI*.85);z=side*.85*Math.sin(q*Math.PI);y=side*.45*Math.sin(q*Math.PI);}else{x=-2.1+3.3*Math.sin(p*Math.PI*.8);z=side*.6*Math.sin(p*Math.PI);}}
 if(state==='recover'){x=.65*rec+.12*Math.sin(now*.009+i);z=side*(.2+.18*rec);}
 const blend=1-Math.exp(-dt*(state==='strike'?24:9));arm.rotation.x=T.MathUtils.lerp(arm.rotation.x,x,blend);arm.rotation.z=T.MathUtils.lerp(arm.rotation.z,z,blend);arm.rotation.y=T.MathUtils.lerp(arm.rotation.y,y,blend);
});
}
