// Keep the four upper structures separate from their walkable lobbies.
// World-space vertices allow the existing chunk loader to handle distance culling.
const Avenue=(()=>{
 const towers=[], random=mulberry32(9602);
 function build(){
   const hedge=TM(LEAF_TEX,{color:0x91ae82});
   const frames=M('#373e44'),stone=M('#b7afa2'),ivory=M('#e6e0d5');
   const windows=['#385362','#556d77','#617986','#475763'].map(c=>glassMat(c,{roughness:.28,metalness:.36,envMapIntensity:.65}));
   const warm=nightEmi(M('#877762'),.54);
   const initial=S.children.slice();
   for(const o of initial){
     if(o.position.x===17.9 && Math.abs(o.position.y-.875)<.01 && o.position.z>42 && o.position.z<172)o.material=hedge;
   }
   for(const [a,b,floors] of [[46,74,15],[82,110,14],[118,140,16],[148,170,13]]){
     const z=(a+b)/2, root=new THREE.Group();
     const pieces=initial.filter(o=>o.isMesh && Math.abs(o.position.z-z)<.001 &&
       o.position.y>4.5 && [35.4,27.4,35.5,35.6].some(x=>Math.abs(o.position.x-x)<.001)
       && o.geometry.type==='BoxGeometry' && o.geometry.parameters.depth>=b-a-6.01);
     if(!pieces.some(m=>Math.abs(m.geometry.parameters.height-floors*3.2)<.01))continue;
     pieces.forEach(o=>root.add(o));
     const box=(x,y,zc,w,h,d,mat,cast=false)=>addBox(x,y,zc,w,h,d,mat,{parent:root,cast});
     const bays=Math.floor((b-a-1)/3.7), width=(b-a-1)/bays;
     for(let j=0;j<bays;j++){
       const center=a+.5+width*(j+.5);
       const projecting=j%3===1;
       box(27.42,4.4,center-width*.5+.085,.35,3.2*floors,.17,stone,true);
       for(let i=0;i<floors;i++){
         const y=4.4+3.2*i;
         const mat=random()<.23?warm:windows[Math.floor(random()*4)];
         box(27.544,y+.5,center,.1,2.25,width-.32,frames);
         box(27.481,y+.59,center,.045,2.07,width-.53,mat);
         box(27.435,y+.5,center,.055,2.25,.066,ivory);
         box(27.4,y+2.14,center,.065,.055,width-.37,frames);
         const depth=projecting?1.08:.4;
         box(27.55-depth/2,y+.24,center,depth,.2,width-.10,stone,projecting);
         if(projecting){
           box(26.56,y+.41,center,.10,.66,width-.14,ivory);
           box(26.55,y+1.23,center,.09,.065,width-.1,frames);
           for(const side of [-1,1])box(26.99,y+.4,center+side*(width/2-.12),1,.86,.13,ivory);
           box(26.55,y+1.05,center,.06,.2,.06,frames);
           if(random()<.58)box(26.92,y+1.04,center-.44,.48,.34,1.17,hedge);
         }else if(i<6&&random()<.44){
           box(27.17,y+.52,center+.75,.42,.62,.86,ivory);
           for(let k=0;k<6;k++)box(26.95,y+.6+.074*k,center+.75,.03,.036,.72,frames);
         }
       }
     }
     mergeStatic(root);root.userData.noLift=true;scene.add(root);
     const occluders=root.children.filter(m=>blockers.includes(m));
     towers.push({root,a,b,occluders,hp:3,height:floors*3.2+4,drop:0});
     // Recessed lobby glazing, mullions and a contrasting entrance canopy.
     for(const side of [-1,1]){
       addBox(26.90,.16,z+side*1.02,.12,3.13,.078,frames,{cast:false});
       addBox(26.78,1.06,z+side*.11,.10,.64,.033,ivory,{cast:false});
     }
     addBox(26.1,3.67,z,1.98,.18,6.2,frames);
   }
   // Keep all surface details outside the sprint lane and all new props non-blocking.
   const iron=M('#42474b'),trim=M('#8d9394');
   for(const [x,z,style] of TREE_SPOTS){
     if(style!=='street'||x!==6.6||z< -115||z>172)continue;
     for(let k=0;k<17;k++){
       const leaf=new THREE.Mesh(G_LEAF,hedge);
       leaf.scale.set(.18+random()*.24,.12+random()*.15,.24+random()*.16);
       leaf.position.set(x+(random()-.5)*1.65,.62,z+(random()-.5)*4.35);
       S.add(leaf);
     }
     addBox(4.74,.012,z,.46,.012,.85,iron,{cast:false});
     for(let k=0;k<10;k++)addBox(4.74,.025,z-.37+k*.081,.42,.005,.027,trim,{cast:false});
     for(const side of [-1,1])addBox(6.6,.55,z+side*2.54,2.4,.052,.115,stone,{cast:false});
   }
 }
 return {build,towers};
})();
