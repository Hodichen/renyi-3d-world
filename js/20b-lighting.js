// V95. All noise and foliage use a separate seed so the street layout stays unchanged.
const StreetLight = (() => {
 const rng=mulberry32(95381);
 const skyU=sky.material.uniforms;
 Object.assign(skyU,{
   lightDir:{value:new THREE.Vector3()}, cloudTime:{value:0},
   cloudCover:{value:0}, sunTint:{value:new THREE.Color()}, overcast:{value:0}
 });
 // Clip-space sky: never clipped by a short view distance, including the low preset.
 sky.material.vertexShader=SKY_VS.replace('1.);}', '1.);gl_Position.z=gl_Position.w*.99999;}');
 sky.frustumCulled=false;
 sky.renderOrder=5;
 sky.material.fragmentShader=`
 varying vec3 vP;
 uniform vec3 top,bot,glow,lightDir,sunTint;
 uniform float cloudTime,cloudCover,overcast;
 float hash21(vec2 p){
   vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
   a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
 }
 float noise2(vec2 p){
   vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
   return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),
              mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);
 }
 float vapor(vec2 p){
   mat2 rot=mat2(1.64,-1.23,1.23,1.64);
   float n=.52*noise2(p);p=rot*p;
   n+=.26*noise2(p);p=rot*p;
   n+=.13*noise2(p);p=rot*p;
   return n+.07*noise2(p)+.035*noise2(rot*p);
 }
 void main(){
   vec3 dir=normalize(vP);
   float h=max(dir.y,0.);
   float d=max(dot(dir,lightDir),0.);
   vec3 c=mix(bot,top,1.-exp(-3.8*h))+glow*exp(-8.*h)*(.24+.76*d);
   float haze=.15*pow(d,8.)+.38*pow(d,135.);
   float disk=smoothstep(.99983,.99994,d);
   c+=sunTint*(haze+disk)*(1.-overcast);
   if(h>.006 && cloudCover>0.){
     vec2 uv=dir.xz/(h+.11)*1.35+vec2(cloudTime*.009,cloudTime*.002);
     float n=vapor(uv);
     float a=smoothstep(.45,.68,n+cloudCover-.48)*smoothstep(.008,.16,h);
     float edge=clamp(3.5*(n-vapor(uv+lightDir.xz*.13))+.45,0.,1.);
     vec3 clouds=mix(bot*.73+top*.12,bot*.82+sunTint*.4,edge);
     c=mix(c,clouds,a*.94);
   }
   gl_FragColor=vec4(c,1.);
 }`;

 // Use the scene depth already resolved by the WebGL2 render target. Pair samples
 // across the centre so a flat, sloping pavement doesn't darken like a corner.
 const shader=FinalShader;
 Object.assign(shader.uniforms,{
   streetDepth:{value:null}, depthRange:{value:new THREE.Vector2()},
   px:{value:new THREE.Vector2()}, occlusion:{value:0}, evening:{value:0}
 });
 shader.fragmentShader=shader.fragmentShader.replace('void main()',`
 uniform sampler2D streetDepth;
 uniform vec2 depthRange,px;
 uniform float occlusion,evening;
 float metres(vec2 uv){
   float x=texture2D(streetDepth,uv).r;
   return depthRange.x/(1.-x*depthRange.y);
 }
 float pairShade(vec2 delta,float z,float r){
   float a=z-metres(vUv+delta),b=z-metres(vUv-delta);
   vec2 diff=vec2(a,b);
   vec2 v=clamp(diff/r-.06,-1.,1.)*(1.-smoothstep(vec2(r),vec2(3.*r),abs(diff)));
   return clamp(v.x+v.y,0.,1.);
 }
 float contact(){
   if(occlusion<.01)return 1.;
   float z=metres(vUv);
   if(z>48.)return 1.;
   float radius=clamp(.28/(z*px.y),2.,19.);
   vec2 stepUV=px*radius;
   float r=radius*z*px.y;
   float sum=pairShade(stepUV*vec2(.29,.06),z,r*.29)
            +pairShade(stepUV*vec2(-.10,.37),z,r*.38)
            +pairShade(stepUV*vec2(.46,.42),z,r*.62)
            +pairShade(stepUV*vec2(-.61,.58),z,r*.84)
            +pairShade(stepUV*vec2(.96,-.27),z,r);
   return 1.-.102*sum*occlusion*(1.-smoothstep(18.,48.,z));
 }
 void main()`).replace('c*=uExpo;',`
   c*=contact();
   float lum=dot(c,vec3(.2126,.7152,.0722));
   float warm=smoothstep(.38,.92,lum);
   c*=mix(vec3(.94,1.,1.065),vec3(1.025,1.,.965),warm);
   c+=vec3(.009,.014,.021)*(1.-warm);
   c+=evening*.09*sqrt(max(c,vec3(0.)))*(1.-clamp(c,0.,1.));
   c=mix(c,smoothstep(vec3(.0),vec3(1.),c),.15);
   c*=uExpo;`);

 // Texture atlas of small leafy twigs, with actual gaps around the silhouette.
 function branches(){
   const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
   const g=canvas.getContext('2d');
   for(let j=0;j<32;j++){
     const x=128+(rng()-.5)*144,y=120+(rng()-.5)*150;
     g.strokeStyle='#493f2a';g.lineWidth=1.7;
     g.beginPath();g.moveTo(128,148);g.lineTo(x,y);g.stroke();
     for(let k=0;k<29;k++){
       const a=rng()*6.283,l=rng()*39;
       g.fillStyle='hsl('+(82+rng()*32)+', '+(28+rng()*25)+'%, '+(21+rng()*29)+'%)';
       g.beginPath();g.ellipse(x+Math.cos(a)*l,y+Math.sin(a)*l,6+rng()*6,2+rng()*3,a,0,6.29);g.fill();
     }
   }
   const mat=new THREE.MeshLambertMaterial({map:mkTex(canvas,false),alphaTest:.43,side:THREE.DoubleSide});
   mat.userData.twig=true;
   const pos=[],uv=[],norm=[];
   const cards=isTouch?9:23;
   for(let j=0;j<cards;j++){
     const y=2*(j+.5)/cards-1, a=j*2.39996, r=Math.sqrt(1-y*y);
     const axis=new THREE.Vector3(r*Math.cos(a),y,r*Math.sin(a));
     const u=new THREE.Vector3(-Math.sin(a),0,Math.cos(a));
     const v=new THREE.Vector3().crossVectors(axis,u);
     u.addScaledVector(axis,.68);
     for(const [x,z] of [[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){
       const p=axis.clone().multiplyScalar(.89).addScaledVector(u,(x-.5)*1.16).addScaledVector(v,(z-.5)*1.2);
       pos.push(p.x,p.y*(p.y<0?.73:1),p.z);uv.push(x,z);norm.push(axis.x,axis.y,axis.z);
     }
   }
   const geo=new THREE.BufferGeometry();
   for(const [name,data,size] of [['position',pos,3],['normal',norm,3],['uv',uv,2]])
     geo.setAttribute(name,new THREE.Float32BufferAttribute(data,size));
   const list=[];
   S.traverse(o=>{if(o.geometry===G_LEAF && LEAF.includes(o.material) && o.scale.x>.8)list.push(o);});
   for(const o of list){
     const twig=new THREE.Mesh(geo,mat);
     twig.position.copy(o.position);twig.scale.copy(o.scale);twig.rotation.y=rng()*6.28;
     o.scale.multiplyScalar(isTouch ? .94:.84);
     o.parent.add(twig);
   }
   return mat;
 }
 let foliage=null;
 function landscape(){
   if(isTouch||QUALITY.level!=='low')foliage=branches();
   for(const m of [...LEAF,...LEAFS])m.color.multiply(new THREE.Color(.74,.77,.8));
   // Grouted, bevelled running bond paving. The height channel drives the normal map.
   const n=isTouch?256:512;
   const c=document.createElement('canvas'),h=document.createElement('canvas');
   c.width=c.height=h.width=h.height=n;
   const g=c.getContext('2d'),b=h.getContext('2d');
   for(const ctx of [g,b]){ctx.scale(n/512,n/512);ctx.fillStyle='#514b42';ctx.fillRect(0,0,512,512);}
   for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
     const x=i*64+(j%2)*32,y=j*32,l=35+rng()*13;
     g.fillStyle=rng()<.68?'hsl(15,21%,'+l+'%)':'hsl(32,6%,'+(l+5)+'%)';
     g.fillRect(x+1,y+1,62,30);
     b.fillStyle='#929292';b.fillRect(x+1,y+1,62,30);
     b.fillStyle='#bfbfbf';b.fillRect(x+2,y+2,60,28);
   }
   const pixels=g.getImageData(0,0,n,n);
   for(let i=0;i<pixels.data.length;i+=4){
     const a=(rng()-.5)*24;
     for(let k=0;k<3;k++)pixels.data[i+k]+=a;
   }
   g.putImageData(pixels,0,0);
   T_PAVER.image=c;T_PAVER.needsUpdate=true;
   if(QUALITY.level!=='low'){
     SW.paver[2].normalMap=mkTex(pbrNormalFromHeight(h,.85),true);
     ROAD.normalMap=mkTex(pbrNormalFromHeight(T_ASPHALT.image,.95),true);
     SW.paver[2].normalScale.set(.55,.55);
     ROAD.normalScale.set(.7,.7);
   }
 }
 // One instanced draw for the warm falloff around visible lamp bulbs.
 let halos;
 function lamps(){
   const lights=LIGHTS.filter(l=>l.kind==='lamp');
   const mat=new THREE.ShaderMaterial({
     transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
     uniforms:{strength:{value:0}},
     vertexShader:`
       varying vec2 st; varying vec3 tint;
       void main(){
         vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
         st=uv-.5;
         tint=instanceColor*(1.-smoothstep(34.,120.,-center.z));
         center.xy+=position.xy*3.4;
         center.z+=.36;
         gl_Position=projectionMatrix*center;
       }`,
     fragmentShader:`
       varying vec2 st; varying vec3 tint;uniform float strength;
       void main(){
         float r=length(st);
         float v=(exp(-r*9.)*.43+exp(-r*25.)*.48)*(1.-smoothstep(.32,.5,r));
         gl_FragColor=vec4(tint,v*strength);
       }`
   });
   halos=new THREE.InstancedMesh(G_PLANE,mat,lights.length);
   const M=new THREE.Matrix4();
   lights.forEach((l,i)=>{
     halos.setMatrixAt(i,M.makeTranslation(l.x,l.y,l.z));
     halos.setColorAt(i,l.c);
   });
   halos.frustumCulled=false;halos.userData.noLift=true;scene.add(halos);
 }
 // Modulate the merged masonry in world space without adding material batches.
 function masonry(){
   const c=document.createElement('canvas');c.width=c.height=256;
   const g=c.getContext('2d'),img=g.createImageData(256,256);
   for(let i=0;i<img.data.length;i+=4){
     img.data[i]=rng()*255;img.data[i+1]=rng()*255;img.data[i+2]=rng()*255;img.data[i+3]=255;
   }
   g.putImageData(img,0,0);
   const noise=mkTex(c,true);
   for(const mat of Object.values(VCM)){
     mat.onBeforeCompile=s=>{
       s.uniforms.surfaceNoise={value:noise};
       s.vertexShader='varying vec3 scenePos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nscenePos=position;');
       s.fragmentShader='varying vec3 scenePos; uniform sampler2D surfaceNoise;\n'+s.fragmentShader.replace('#include <color_fragment>',`
         #include <color_fragment>
         vec2 wall=vec2(scenePos.x+scenePos.z,scenePos.y);
         vec3 weather=texture2D(surfaceNoise,wall*vec2(.029,.002)).rgb;
         float fleck=texture2D(surfaceNoise,wall*.21).g;
         float vertical=1.-smoothstep(.15,.72,abs(normalize(cross(dFdx(scenePos),dFdy(scenePos))).y));
         float stain=.10*(weather.r-.5)+.075*(fleck-.5)-.21*exp(-abs(scenePos.y-.18)*1.6);
         diffuseColor.rgb*=1.+vertical*stain;
       `);
     };
   }
 }

 const palettes={
   day:['#377dbb','#ccdfe6','#adc5e6','#9a9286',.67,1.06,.48],
   dawn:['#5378af','#f7c699','#b0bbd5','#857674',.67,.93,.49],
   dusk:['#354c80','#efa477','#9ca7c9','#77646b',.64,.94,.52],
   night:['#07132f','#364568','#8d9fcb','#594b49',.64,.26,.44]
 };
 let ready=false;
 function preset(){
   if(!ready){
     if(renderer.capabilities.isWebGL2 && !isTouch && QUALITY.level!=='low')masonry();
     lamps();ready=true;
   }
   halos.visible=ST.night>.12 && QUALITY.level!=='low';
   halos.material.uniforms.strength.value=ST.night*(ST.rain?1.15:.92);
   SW.paver[2].roughnessMap=ST.rain?T_PUDDLE:null;
   SW.paver[2].needsUpdate=true;
   const [top,base,up,down,fill,key,cover]=palettes[ST.tod];
   const night=ST.tod==='night', rainOn=ST.rain;
   const dense=QUALITY.level==='high'||QUALITY.level==='ultra';
   skyU.lightDir.value.copy(SUN_OFF).normalize();
   skyU.sunTint.value.copy(sun.color).multiplyScalar(night ? .24:1);
   skyU.top.value.set(top);skyU.bot.value.set(base);
   if(isTouch)scene.fog.color.lerp(skyU.bot.value,.76);
   if(rainOn){
     skyU.top.value.lerp(new THREE.Color(night?'#152239':'#62707f'),.76);
     skyU.bot.value.lerp(scene.fog.color,.8);
   }
   skyU.cloudCover.value=QUALITY.level==='low'?0:rainOn ? .68:cover;
   skyU.overcast.value=rainOn ? .92:0;
   hemi.color.set(up);hemi.groundColor.set(down);hemi.intensity=fill*(rainOn?1.12:1);
   sun.intensity*=key/PRESETS[ST.tod].sunI;
   sun.shadow.bias=-.00021;
   sun.shadow.normalBias=.038;
   if(!finalPass||!composer)return;
   const u=finalPass.uniforms;
   u.uSat.value*=.91;u.uVig.value=ST.film ? .28:.12;
   u.uBlur.value=0;u.uGrain.value=ST.film ? .026:0;
   u.evening.value=night?1:ST.tod==='dusk' ? .45:0;
   // Final pass writes to the screen. Keep the same scene buffer across frames.
   finalPass.needsSwap=false;
   const rt=composer.readBuffer;
   if(dense && renderer.capabilities.isWebGL2 && !rt.depthTexture){
     rt.dispose();
     rt.depthTexture=new THREE.DepthTexture(rt.width,rt.height,THREE.UnsignedIntType);
   }
   u.streetDepth.value=rt.depthTexture||null;
   u.occlusion.value=dense && rt.depthTexture?1:0;
   u.depthRange.value.set(camera.near,1-camera.near/camera.far);
   for(const m of MERGED){
     if(m.material===foliage||LEAF.includes(m.material))m.castShadow=QUALITY.shadow>0 && m.material!==foliage;
   }
 }
 function frameUpdate(t){
   skyU.cloudTime.value=t;
   if(finalPass)finalPass.uniforms.px.value.set(1/composer.readBuffer.width,1/composer.readBuffer.height);
   // The flyover uses a much wider shadow camera. Restore street precision on exit.
   if(!FREECAM){
     const sc=sun.shadow.camera, span=QUALITY.level==='medium'?39:QUALITY.level==='ultra'?76:54;
     if(sc.right!==span){
       sc.left=sc.bottom=-span;sc.right=sc.top=span;sc.updateProjectionMatrix();
     }
   }
 }
 return {landscape,preset,frameUpdate};
})();
