// V97. Keep mobile edges clean without another render target or a second scene pass.
const Detail97=(()=>{
 if(isTouch){
   const marker='vec3 c=texture2D(tDiffuse,vUv).rgb;';
   FinalShader.fragmentShader=FinalShader.fragmentShader.replace(marker,'vec3 c=filterEdges(vUv);')
     .replace('void main()',`
     float intensity(vec3 c){return dot(c,vec3(.299,.587,.114));}
     vec3 filterEdges(vec2 uv){
       vec3 mid=texture2D(tDiffuse,uv).rgb;
       vec2 h=px*.5;
       float a=intensity(texture2D(tDiffuse,uv-h).rgb);
       float b=intensity(texture2D(tDiffuse,uv+vec2(h.x,-h.y)).rgb);
       float c=intensity(texture2D(tDiffuse,uv+vec2(-h.x,h.y)).rgb);
       float d=intensity(texture2D(tDiffuse,uv+h).rgb);
       float lo=min(intensity(mid),min(min(a,b),min(c,d)));
       float hi=max(intensity(mid),max(max(a,b),max(c,d)));
       if(hi-lo<max(.026,.095*hi))return mid;
       vec2 edge=vec2(c+d-a-b,a+c-b-d);
       float damp=max(.008,.03125*(a+b+c+d));
       vec2 stepUV=px*clamp(edge/(min(abs(edge.x),abs(edge.y))+damp),-5.,5.);
       vec3 narrow=.5*(texture2D(tDiffuse,uv-stepUV/6.).rgb+texture2D(tDiffuse,uv+stepUV/6.).rgb);
       vec3 wide=.5*narrow+.25*(texture2D(tDiffuse,uv-.5*stepUV).rgb+texture2D(tDiffuse,uv+.5*stepUV).rgb);
       float v=intensity(wide);
       return mix(mid,v<lo||v>hi?narrow:wide,.84);
     }
     void main()`);
 }
 // Contact shading follows the real car's local transform. One shared texture for all cars.
 const canvas=document.createElement('canvas');canvas.width=128;canvas.height=256;
 const ctx=canvas.getContext('2d');
 ctx.filter='blur(7px)';ctx.fillStyle='#08090e';ctx.fillRect(19,24,90,208);
 ctx.filter='none';
 const shade=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(canvas),transparent:true,
   opacity:.72,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3});
 const data=new WeakMap();
 function dress(root){
   const glass=[];
   root.traverse(o=>{
     if(!o.isMesh)return;
     for(const m of Array.isArray(o.material)?o.material:[o.material]){
       if(!m.isMeshStandardMaterial||!/glass/i.test(m.name)||/red|tail|lamp|light/i.test(m.name))continue;
       m.roughness=.21;m.metalness=.28;
       if(m.color.getHSL({}).l<.13)m.color.lerp(new THREE.Color(0x526b80),.32);
       glass.push(m);
     }
   });
   const patch=new THREE.Mesh(G_PLANE,shade);
   patch.scale.set(2.55,5.15,1);patch.rotation.x=-Math.PI/2;patch.position.y=.027;
   root.add(patch);data.set(root,glass);return glass;
 }
 let next=0,lastEnv=null;
 function tick(){
   if(time<next&&lastEnv===envRT)return;
   next=time+.18;lastEnv=envRT;
   for(const c of window.CARLIST||[]){
     if(!c.G||!c.G.visible||!c.g.visible)continue;
     const glass=data.get(c.G)||dress(c.G);
     for(const m of glass){
       if(!envRT||m.envMap===envRT.texture)continue;
       const first=!m.envMap;
       m.envMap=envRT.texture;m.envMapIntensity=ST.night>.5 ? .46 : .34;
       if(first)m.needsUpdate=true;
     }
   }
 }
 return {tick};
})();
