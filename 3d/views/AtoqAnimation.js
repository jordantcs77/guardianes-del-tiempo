export function animateLocomotion({body,legs,arms,cape,head,phase,blend,running,time}){
 const idle=1-blend;
 for(let i=0;i<2;i++){
 const p=phase+i*Math.PI,side=i===0?-1:1,amp=running?.82:.48;
 legs[i][0].rotation.x=Math.sin(p)*amp*blend;
 legs[i][1].rotation.x=Math.max(0,Math.sin(p-.7))*(running?1.12:.68)*blend;
 arms[i][0].rotation.x=-Math.sin(p)*amp*.78*blend+.035*Math.sin(time*1.8+i)*idle;
 arms[i][0].rotation.z=side*(.08+.05*blend);
 arms[i][1].rotation.x=-.18-(running?.72:.25)*blend;
 }
 body.position.y=.99+Math.abs(Math.sin(phase))*(running?.065:.035)*blend+.009*Math.sin(time*2.2)*idle;
 body.rotation.x=(running?.21:.045)*blend;
 body.rotation.z=Math.sin(phase)*.035*blend;
 cape.rotation.x=-.12-(running?.48:.22)*blend+Math.sin(phase*.7)*.09*blend+.035*Math.sin(time*2.1)*idle;
 head.rotation.x=-body.rotation.x*.65+Math.sin(phase*2)*.018*blend;
 head.rotation.z=-body.rotation.z*.55;
}
