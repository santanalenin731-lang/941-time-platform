import{u as Ee,g as ye,j as o,S as Ce,C as Ne,a as je}from"./index-W585GFdK.js";import{r as n}from"./react-vendor-nf7bT_Uh.js";import{V as A,W as Fe,S as Ge,P as Te,a as k,T as Ye,b as Xe,M as y,c as b,B as Oe,G as ke,R as Ue,D as Me}from"./three-vendor-BJQzgmRl.js";import{P as Ae,a as We}from"./play-KrrlkOIW.js";import"./firebase-vendor-Di90KeTS.js";function U(a,P,u){const w=a*(Math.PI/180),R=P*(Math.PI/180),S=u*Math.cos(w)*Math.cos(R),d=u*Math.sin(w),W=-u*Math.cos(w)*Math.sin(R);return new A(S,d,W)}const Ke=({city:a})=>{const{language:P}=Ee(),u=P==="en",w=n.useRef(null),[R,S]=n.useState(!1),[d,W]=n.useState(!1),[be,Pe]=n.useState(!1),D=96,ee=e=>{const t=e.lat*(Math.PI/180);return{rotY:-(e.lng*(Math.PI/180))-Math.PI/2,rotX:Math.max(-Math.PI/2.6,Math.min(Math.PI/2.6,t))}},I=ee(a),L=n.useRef(I.rotY),V=n.useRef(I.rotX),c=n.useRef(I.rotY),l=n.useRef(I.rotX),m=n.useRef({x:0,y:0}),z=n.useRef(!1),E=n.useRef({x:0,y:0}),B=n.useRef(!1),C=n.useRef(0),N=n.useRef(null),q=n.useRef(new A(1,0,0));n.useEffect(()=>{if(B.current=d,!d){C.current=0;const e=ye(new Date);q.current.copy(U(e.lat,e.lng,1).normalize())}},[d]),n.useEffect(()=>{const{rotY:e,rotX:t}=ee(a);let i=(e-c.current)%(2*Math.PI);if(i>Math.PI&&(i-=2*Math.PI),i<-Math.PI&&(i+=2*Math.PI),L.current=c.current+i,V.current=t,m.current={x:0,y:0},N.current){const v=U(a.lat,a.lng,D);N.current.position.copy(v),N.current.quaternion.setFromUnitVectors(new A(0,1,0),v.clone().normalize())}},[a]),n.useEffect(()=>{const e=w.current;if(!e)return;let t;try{t=new Fe({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{Pe(!0);return}const i=e.clientWidth||600,v=e.clientHeight||420,x=i/v,ne=new Ge,M=new Te(38,x,.1,1e3),j=300;M.position.set(0,0,x<1?j/x:j),t.setSize(i,v),t.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.appendChild(t.domElement);const H=(r=new Date)=>{const s=ye(r);q.current.copy(U(s.lat,s.lng,1).normalize())};H();const re=new k(D,72,72),De="/941-time-platform/".endsWith("/")?"/941-time-platform/":"/941-time-platform//",_=new Ye().load(`${De}earth-blue-marble.jpg`,void 0,void 0,()=>console.warn("Earth texture failed to load"));_.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());const oe=new Xe({uniforms:{uMap:{value:_},uSunDir:{value:q.current}},vertexShader:`
        uniform vec3 uSunDir;

        varying vec2 vUv;
        varying vec3 vLocalNormal;
        varying vec3 vViewNormal;
        varying vec3 vViewPos;
        varying vec3 vSunView;

        void main() {
          vUv = uv;
          vLocalNormal = normalize(normal);
          vViewNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPosition.xyz;
          vSunView = normalize((modelViewMatrix * vec4(uSunDir, 0.0)).xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform vec3 uSunDir;

        varying vec2 vUv;
        varying vec3 vLocalNormal;
        varying vec3 vViewNormal;
        varying vec3 vViewPos;
        varying vec3 vSunView;

        void main() {
          vec3 tex = texture2D(uMap, vUv).rgb;
          vec3 localN = normalize(vLocalNormal);
          vec3 viewN = normalize(vViewNormal);
          vec3 viewDir = normalize(vViewPos);
          vec3 sunLocal = normalize(uSunDir);

          float sunDot = dot(localN, sunLocal);
          float dayFactor = smoothstep(-0.18, 0.24, sunDot);

          // Distinguish landmasses (vegetation, desert, snow) from ocean in Blue Marble texture
          float luma = dot(tex, vec3(0.299, 0.587, 0.114));
          float landSignal = (tex.r + tex.g) * 0.5 - tex.b;
          float landMask = clamp(
            smoothstep(-0.075, 0.035, landSignal) + smoothstep(0.55, 0.72, luma),
            0.0,
            1.0
          );

          // Vivid daylight colors with slightly brighter azure oceans & crisp landmasses
          vec3 dayOcean = mix(vec3(0.08, 0.27, 0.52), tex * 1.45, 0.65);
          vec3 dayLand = tex * 1.2 + vec3(0.03, 0.035, 0.02);
          vec3 dayBase = mix(dayOcean, dayLand, landMask);
          float dayShade = 0.74 + 0.34 * max(sunDot, 0.0);
          vec3 dayColor = dayBase * dayShade;

          // Subtle ocean sun-glint specular on the sunlit hemisphere
          vec3 sunView = normalize(vSunView);
          vec3 halfVec = normalize(sunView + viewDir);
          float spec = pow(max(dot(viewN, halfVec), 0.0), 28.0) * (1.0 - landMask) * smoothstep(0.0, 0.35, sunDot);
          dayColor += vec3(0.55, 0.78, 1.0) * spec * 0.26;

          // Legible moonlit night side: deep sapphire oceans & clearly visible slate-blue continents
          vec3 nightOcean = vec3(0.075, 0.155, 0.285) + tex * vec3(0.18, 0.26, 0.38);
          vec3 nightLand = vec3(0.19, 0.30, 0.43) + tex * vec3(0.42, 0.48, 0.44);
          float nightRelief = 0.82 + 0.22 * max(dot(viewN, normalize(vec3(0.15, 0.25, 1.0))), 0.0);
          vec3 nightColor = mix(nightOcean, nightLand, landMask) * nightRelief;

          // Blend day and night across the real-time solar terminator
          vec3 color = mix(nightColor, dayColor, dayFactor);

          // Warm amber/peach atmospheric twilight band right along the terminator
          float twilight = exp(-pow(sunDot * 5.2, 2.0));
          color += vec3(0.42, 0.20, 0.08) * twilight * (0.32 + 0.25 * landMask);

          // Soft sky-blue atmospheric Fresnel limb glow
          float fresnel = pow(1.0 - max(dot(viewDir, viewN), 0.0), 3.0);
          vec3 atmoColor = mix(vec3(0.24, 0.56, 0.90), vec3(0.35, 0.74, 1.0), dayFactor);
          color += atmoColor * fresnel * (0.28 + 0.26 * dayFactor);

          gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
        }
      `}),p=new y(re,oe);ne.add(p);const Ie=window.setInterval(()=>{B.current||H()},6e4),ae=new k(D*1.022,48,48),se=new b({color:5815551,transparent:!0,opacity:.11,side:Oe}),Le=new y(ae,se);p.add(Le);const h=new ke;N.current=h;const ie=new k(2.1,24,24),ce=new b({color:5815551}),$=new y(ie,ce);$.position.y=1.4,h.add($);const le=new k(1.1,20,20),ue=new b({color:16777215}),de=new y(le,ue);de.position.y=1.9,h.add(de);const J=new Ue(2,2.9,36),K=new b({color:5815551,side:Me,transparent:!0,opacity:.8}),F=new y(J,K);F.rotation.x=Math.PI/2,F.position.y=.7,h.add(F);const Q=new b({color:8769279,side:Me,transparent:!0,opacity:.6}),G=new y(J,Q);G.rotation.x=Math.PI/2,G.position.y=.75,h.add(G),p.add(h);const me=U(a.lat,a.lng,D);h.position.copy(me),h.quaternion.setFromUnitVectors(new A(0,1,0),me.clone().normalize()),p.rotation.y=c.current,p.rotation.x=l.current;const ve=r=>{r.preventDefault(),O()},he=()=>{X()};t.domElement.addEventListener("webglcontextlost",ve),t.domElement.addEventListener("webglcontextrestored",he);const Ve=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let g=null,T=!0,Y=0;const pe=()=>{if(!T||document.hidden){g=null;return}if(!Ve){Y+=.022;const r=1+.1*Math.sin(Y*2.5);$.scale.set(r,r,r);const s=Y*.42%1,f=1+s*2.1;F.scale.set(f,f,f),K.opacity=.72*(1-s);const xe=(Y*.42+.5)%1,Z=1+xe*2.1;G.scale.set(Z,Z,Z),Q.opacity=.55*(1-xe)}if(B.current){C.current=(C.current+.08)%24;const r=new Date(Date.now()+C.current*36e5);H(r)}z.current||(Math.abs(m.current.x)>2e-4||Math.abs(m.current.y)>2e-4?(c.current+=m.current.x,l.current=Math.max(-Math.PI/2.4,Math.min(Math.PI/2.4,l.current+m.current.y)),m.current.x*=.93,m.current.y*=.93,L.current=c.current,V.current=l.current):(c.current+=(L.current-c.current)*.08,l.current+=(V.current-l.current)*.08)),p.rotation.y=c.current,p.rotation.x=l.current,t.render(ne,M),g=requestAnimationFrame(pe)},X=()=>{g===null&&T&&!document.hidden&&(g=requestAnimationFrame(pe))},O=()=>{g!==null&&(cancelAnimationFrame(g),g=null)},ge=new IntersectionObserver(r=>{var s;T=((s=r[0])==null?void 0:s.isIntersecting)??!0,T?X():O()},{threshold:.02});ge.observe(e);const fe=()=>{document.hidden?O():X()};document.addEventListener("visibilitychange",fe),X();const ze=()=>{if(!e)return;const r=e.clientWidth,s=e.clientHeight;if(r===0||s===0)return;const f=r/s;M.aspect=f,M.position.set(0,0,f<1?j/f:j),M.updateProjectionMatrix(),t.setSize(r,s)},we=new ResizeObserver(ze);return we.observe(e),()=>{window.clearInterval(Ie),document.removeEventListener("visibilitychange",fe),ge.disconnect(),we.disconnect(),O(),t.domElement.removeEventListener("webglcontextlost",ve),t.domElement.removeEventListener("webglcontextrestored",he),e.contains(t.domElement)&&e.removeChild(t.domElement),t.dispose(),re.dispose(),oe.dispose(),_.dispose(),ae.dispose(),se.dispose(),ie.dispose(),ce.dispose(),le.dispose(),ue.dispose(),J.dispose(),K.dispose(),Q.dispose()}},[]);const Re=e=>{z.current=!0,S(!0),m.current={x:0,y:0},E.current={x:e.clientX,y:e.clientY},e.currentTarget.setPointerCapture(e.pointerId)},Se=e=>{if(!z.current)return;const t=e.clientX-E.current.x,i=e.clientY-E.current.y,v=t*.0055,x=i*.0055;c.current+=v,l.current=Math.max(-Math.PI/2.4,Math.min(Math.PI/2.4,l.current+x)),L.current=c.current,V.current=l.current,m.current={x:v*.85,y:x*.85},E.current={x:e.clientX,y:e.clientY}},te=e=>{z.current=!1,S(!1);try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}};return be?null:o.jsx("section",{className:"globe-section","aria-label":u?"Interactive Solar Earth Globe":"Globo Solar Interactivo",children:o.jsxs("div",{className:"globe-frame",children:[o.jsxs("div",{className:"globe-hud-top",children:[o.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"0.45rem",flexWrap:"wrap"},children:[o.jsxs("span",{className:"globe-pill",children:[o.jsx(Ce,{size:13,style:{color:"var(--status-solar)"},"aria-hidden":"true"}),o.jsx("span",{children:u?"Real-time Solar Terminator":"Terminador solar en vivo"})]}),o.jsxs("button",{type:"button",className:"globe-pill",onClick:()=>W(e=>!e),style:{cursor:"pointer",color:d?"var(--accent-primary)":"var(--ink-secondary)",borderColor:d?"var(--accent-border)":"var(--border-subtle)"},children:[d?o.jsx(Ae,{size:12,"aria-hidden":"true"}):o.jsx(We,{size:12,"aria-hidden":"true"}),o.jsx("span",{children:d?u?"Stop 24h":"Detener 24h":u?"Simulate 24h":"Simular 24h"})]})]}),o.jsxs("span",{className:"globe-pill",children:[o.jsx(Ne,{size:13,style:{color:"var(--accent-primary)"},"aria-hidden":"true"}),o.jsxs("span",{children:[je(a,P)," · ",a.lat.toFixed(1),"°, ",a.lng.toFixed(1),"°"]})]})]}),o.jsx("div",{ref:w,className:"globe-canvas-wrap",onPointerDown:Re,onPointerMove:Se,onPointerUp:te,onPointerCancel:te,style:{cursor:R?"grabbing":"grab"},title:u?"Drag to rotate Earth in 3D":"Arrastra para rotar la Tierra en 3D"})]})})};export{Ke as RealisticEarthGlobe};
