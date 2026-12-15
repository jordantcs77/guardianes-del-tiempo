export function animateAttack({body,arms,legs,cape,combo,p,wind,swing,recover}){
const sign=combo===1?-1:1;
body.rotation.y=sign*(-.55*wind+1.15*swing)*recover;
body.rotation.x=(combo===2?-.28+.75*swing:.12)*recover;
body.position.y-=.09*Math.sin(p*Math.PI);
arms[1][0].rotation.x=(combo===2?-2.65*wind+3.1*swing:combo===1?-1.1-.6*wind+1.65*swing:-.8-1.1*wind+2*swing)*recover;
arms[1][0].rotation.z=sign*(-1.15*wind+2.1*swing)*recover;
arms[1][1].rotation.x=-(combo===2?1.25:.95)*recover;
arms[0][0].rotation.x=(combo===2?-1.15:-.65)*recover;
legs[0][0].rotation.x=(combo===1?.35:-.28)*recover;
legs[1][0].rotation.x=(combo===1?-.28:.35)*recover;
cape.rotation.y=-body.rotation.y*.55;
}
