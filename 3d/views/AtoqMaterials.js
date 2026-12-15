export function applyAtoqMaterials(T,{cloth,skin,leather,hair,bronze}){
function relief(kind,repeat){
 const n=128,data=new Uint8Array(n*n*4);
 let seed=1927;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 const noise=(seed/4294967296-.5);
 const weave=Math.sin(x*Math.PI/2)*Math.sin(y*Math.PI/2);
 const v=Math.max(0,Math.min(255,128+noise*(kind==='skin'?22:48)+(kind==='cloth'?weave*38:kind==='hair'?Math.sin(x*.9)*35:0)));
 const i=(y*n+x)*4;data[i]=data[i+1]=data[i+2]=v;data[i+3]=255;
 }
 const t=new T.DataTexture(data,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeat);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;
}
for(const [m,k,r,b,rough,metal] of [[cloth,'cloth',5,.012,.94,0],[skin,'skin',2,.003,.82,0],[leather,'leather',3,.009,.79,0],[hair,'hair',2,.006,.76,0],[bronze,'metal',2,.005,.48,.65]]){
m.bumpMap=relief(k,r);m.bumpScale=b;m.roughness=rough;m.metalness=metal;m.needsUpdate=true;
}
}
