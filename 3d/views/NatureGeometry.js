// Shared organic geometry for stylized trees; no external assets.
export function treeTrunk(T,height,seed=0){
 const g=new T.CylinderGeometry(.12,.28,height,12,12),p=g.attributes.position;
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=y/height+.5,a=Math.atan2(z,x),f=1+.10*Math.sin(a*5+seed)+.06*Math.cos(a*3+t*9);p.setXYZ(i,x*f+.16*Math.sin(t*2.8+seed)*t,y,z*f+.10*Math.sin(t*4)*t);}
 g.computeVertexNormals();return g;
}
export function branch(T,parent,material,from,to,radius){
 const a=new T.Vector3(...from),b=new T.Vector3(...to),d=b.clone().sub(a);const o=new T.Mesh(new T.CylinderGeometry(radius*.32,radius,d.length(),8),material);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());o.castShadow=true;parent.add(o);return o;
}
