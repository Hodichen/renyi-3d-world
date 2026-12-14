// V96: preserve the original rigs, tint masks, skeletons and animation clips.
const Portrait=(()=>{
 const done=new WeakSet(), fill={value:1};
 function finish(m,kind){
   if(done.has(m)||!m.isMeshStandardMaterial)return;
   done.add(m);
   const original=m.onBeforeCompile, key=m.customProgramCacheKey();
   const hair=kind==='hair', masked=kind==='body';
   m.customProgramCacheKey=()=>key+'-v96-'+kind;
   if(m.map)m.map.anisotropy=ANISO;
   m.roughness=hair ? .55:.79;
   m.onBeforeCompile=(shader,renderer)=>{
     original.call(m,shader,renderer);
     shader.uniforms.portraitFill=fill;
     shader.fragmentShader='uniform float portraitFill;\n'+shader.fragmentShader
       .replace('#include <roughnessmap_fragment>',`
         #include <roughnessmap_fragment>
         ${masked?`
           float fabric=clamp(mk.r+mk.g,0.,1.);
           float skinMask=mk.b;
           float texel=max(fwidth(vUv.x),fwidth(vUv.y));
           float weave=sin(1510.*vUv.x)*sin(1420.*vUv.y);
           diffuseColor.rgb*=1.+.047*weave*fabric*(1.-smoothstep(.0008,.0027,texel));
           roughnessFactor=mix(.83,.57,skinMask);
         `:''}
       `)
       .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
         float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
         float rim=pow(1.-facing,3.);
         vec3 wrap=vec3(.96,.98,1.)*(.055+.07*rim);
         ${masked?`
           vec3 skinLight=vec3(1.,.79,.68)*(.32+.09*facing);
           wrap=mix(wrap,skinLight,skinMask);
           outgoingLight+=skinMask*vec3(.043,.018,.011)*rim;
         `:hair?`
           wrap+=vec3(.18,.16,.14)*rim;
           outgoingLight+=vec3(.058,.047,.036)*rim;
         `:'wrap*=1.7;'}
         outgoingLight+=portraitFill*wrap*diffuseColor.rgb*(1.-smoothstep(.24,.92,outgoingLight.g));
         gl_FragColor = vec4( outgoingLight, diffuseColor.a );
       `);
   };
 }
 const packs=new Map();
 const packMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82});
 function bag(color){
   if(!packs.has(color)){
     const parts=[];
     function panel(x,y,z,w,h,d,r,col){
       const g=new THREE.BoxGeometry(w,h,d,3,3,3),p=g.attributes.position,n=g.attributes.normal;
       const a=new THREE.Vector3(),b=new THREE.Vector3(),half=new THREE.Vector3(w/2-r,h/2-r,d/2-r);
       for(let i=0;i<p.count;i++){
         a.fromBufferAttribute(p,i);
         b.set(clamp(a.x,-half.x,half.x),clamp(a.y,-half.y,half.y),clamp(a.z,-half.z,half.z));
         a.sub(b).normalize();n.setXYZ(i,a.x,a.y,a.z);a.multiplyScalar(r).add(b);
         p.setXYZ(i,a.x+x,a.y+y,a.z+z);
       }
       parts.push([g,col]);
     }
     const edge='#252832',dark=shade(color,-25);
     panel(0,0,0,.305,.37,.154,.046,color);
     panel(0,-.046,-.075,.255,.178,.071,.029,dark);
     panel(0,-.049,-.084,.246,.163,.065,.024,color);
     panel(0,.012,-.114,.202,.009,.008,.003,edge);
     panel(-.082,-.005,-.12,.009,.032,.006,.002,'#c3c7c9');
     panel(0,-.089,-.117,.188,.012,.005,.002,'#c9d6cf');
     panel(0,.099,-.078,.061,.04,.006,.002,'#eedcb1');
     panel(0,.099,-.082,.039,.013,.004,.001,edge);
     panel(0,.205,0,.086,.014,.023,.006,edge);
     for(const sign of [-1,1]){
       panel(.036*sign,.19,0,.014,.04,.023,.006,edge);
       panel(.15*sign,-.085,0,.043,.128,.104,.019,dark);
       panel(.106*sign,.0,.194,.042,.29,.023,.01,edge);
       panel(.106*sign,.131,.104,.042,.036,.191,.014,edge);
     }
     packs.set(color,vcMerge(parts));
   }
   const pack=new THREE.Mesh(packs.get(color),packMat);
   pack.castShadow=true;pack.position.set(0,0,-.2);return pack;
 }
 const shadeMat=new THREE.MeshBasicMaterial({map:T_POOL,color:0x120f17,transparent:true,opacity:.53,depthWrite:false});
 const shadows=new THREE.InstancedMesh(G_PLANE,shadeMat,32);
 shadows.count=0;shadows.frustumCulled=false;shadows.userData.noLift=true;scene.add(shadows);
 const matrix=new THREE.Matrix4(),pos=new THREE.Vector3();
 function tick(){
   fill.value=DESIGN ? .42:ST.tod==='night' ? .41:ST.tod==='dusk' ? .68:1;
   let i=0;
   function stamp(c){
     if(!chOnStage(c)||c._ride||c.rt.position.y<-.1)return;
     c.g.getWorldPosition(pos);
     const s=c.g.scale.x;
     matrix.makeRotationX(-Math.PI/2).scale(size.set(.86*s,.57*s,1));
     matrix.setPosition(pos.x,pos.y+.018,pos.z);
     shadows.setMatrixAt(i++,matrix);
   }
   if(PL.onGround&&!PL.veh&&!PL.sit)stamp(player);
   for(const c of window.ALLCH||[]){
     if(i>=32)break;
     if(c!==player&&c.rig&&c._d<25)stamp(c);
   }
   shadows.count=i;shadows.instanceMatrix.needsUpdate=true;
 }
 const size=new THREE.Vector3();
 return {finish,bag,tick};
})();
