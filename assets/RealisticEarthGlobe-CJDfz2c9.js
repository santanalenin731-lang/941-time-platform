import{u as je,U as Me,g as be,j as o,S as Fe,C as Ge,a as Te}from"./index-BYRam7Fv.js";import{r as n}from"./react-vendor-nf7bT_Uh.js";import{V as O,W as Ye,S as Xe,P as ke,a as k,T as Ue,b as Oe,M as y,c as I,B as Ae,G as We,R as Be,D as Pe}from"./three-vendor-BJQzgmRl.js";import{P as qe,a as He}from"./play-3sq3qbW1.js";import"./firebase-vendor-Di90KeTS.js";function U(a,A,w){const h=a*(Math.PI/180),M=A*(Math.PI/180),W=w*Math.cos(h)*Math.cos(M),S=w*Math.sin(h),m=-w*Math.cos(h)*Math.sin(M);return new O(W,S,m)}const et=({city:a})=>{const{t:A,language:w}=je(),h=(Me[w]??Me.en).globe,M=n.useRef(null),[W,S]=n.useState(!1),[m,Re]=n.useState(!1),[Ie,Se]=n.useState(!1),D=96,B=e=>{const t=e.lat*(Math.PI/180);return{rotY:-(e.lng*(Math.PI/180))-Math.PI/2,rotX:Math.max(-Math.PI/2.6,Math.min(Math.PI/2.6,t))}},L=B(a),b=n.useRef(L.rotY),P=n.useRef(L.rotX),c=n.useRef(L.rotY),u=n.useRef(L.rotX),d=n.useRef({x:0,y:0}),V=n.useRef(!1),z=n.useRef({x:0,y:0}),q=n.useRef(!1),N=n.useRef(0),te=n.useRef(a);te.current=a;const C=n.useRef(null),H=n.useRef(new O(1,0,0));n.useEffect(()=>{if(q.current=m,!m){N.current=0;const e=be(new Date);H.current.copy(U(e.lat,e.lng,1).normalize())}},[m]),n.useEffect(()=>{const{rotY:e,rotX:t}=B(a);let i=(e-c.current)%(2*Math.PI);if(i>Math.PI&&(i-=2*Math.PI),i<-Math.PI&&(i+=2*Math.PI),b.current=c.current+i,P.current=t,d.current={x:0,y:0},C.current){const s=U(a.lat,a.lng,D);C.current.position.copy(s),C.current.quaternion.setFromUnitVectors(new O(0,1,0),s.clone().normalize())}},[a]),n.useEffect(()=>{const e=M.current;if(!e)return;let t;try{t=new Ye({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{Se(!0);return}const i=e.clientWidth||600,s=e.clientHeight||420,x=i/s,re=new Xe,R=new ke(38,x,.1,1e3),E=300;R.position.set(0,0,x<1?E/x:E),t.setSize(i,s),t.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.appendChild(t.domElement);const _=(r=new Date)=>{const l=be(r);H.current.copy(U(l.lat,l.lng,1).normalize())};_();const oe=new k(D,72,72),Ve="/".endsWith("/")?"/":"//",$=new Ue().load(`${Ve}earth-blue-marble.jpg`,void 0,void 0,()=>console.warn("Earth texture failed to load"));$.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());const ae=new Oe({uniforms:{uMap:{value:$},uSunDir:{value:H.current}},vertexShader:`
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
          // Tighter transition so the day/night boundary reads clearly
          float dayFactor = smoothstep(-0.06, 0.10, sunDot);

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

          // Dark moonlit night side: deep navy oceans & dim (but still readable) continents
          vec3 nightOcean = vec3(0.012, 0.028, 0.065) + tex * vec3(0.04, 0.06, 0.10);
          vec3 nightLand = vec3(0.045, 0.075, 0.120) + tex * vec3(0.16, 0.18, 0.20);
          float nightRelief = 0.85 + 0.15 * max(dot(viewN, normalize(vec3(0.15, 0.25, 1.0))), 0.0);
          vec3 nightColor = mix(nightOcean, nightLand, landMask) * nightRelief;

          // Subtle warm "city glow" speckle on night-side land for extra contrast
          float glowNoise = fract(sin(dot(floor(vUv * vec2(900.0, 450.0)), vec2(12.9898, 78.233))) * 43758.5453);
          float cityGlow = step(0.985, glowNoise) * landMask * (1.0 - dayFactor) * smoothstep(0.25, 0.6, luma + 0.2);
          nightColor += vec3(1.0, 0.72, 0.35) * cityGlow * 0.55;

          // Blend day and night across the real-time solar terminator
          vec3 color = mix(nightColor, dayColor, dayFactor);

          // Warm amber twilight band right along the terminator (narrower & brighter)
          float twilight = exp(-pow(sunDot * 9.0, 2.0));
          color += vec3(0.55, 0.26, 0.08) * twilight * (0.38 + 0.25 * landMask);

          // Soft sky-blue atmospheric Fresnel limb glow
          float fresnel = pow(1.0 - max(dot(viewDir, viewN), 0.0), 3.0);
          vec3 atmoColor = mix(vec3(0.24, 0.56, 0.90), vec3(0.35, 0.74, 1.0), dayFactor);
          color += atmoColor * fresnel * (0.28 + 0.26 * dayFactor);

          gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
        }
      `}),p=new y(oe,ae);re.add(p);const ze=window.setInterval(()=>{q.current||_()},6e4),se=new k(D*1.022,48,48),ie=new I({color:5815551,transparent:!0,opacity:.11,side:Ae}),Ne=new y(se,ie);p.add(Ne);const v=new We;C.current=v;const ce=new k(2.1,24,24),le=new I({color:5815551}),J=new y(ce,le);J.position.y=1.4,v.add(J);const ue=new k(1.1,20,20),de=new I({color:16777215}),me=new y(ue,de);me.position.y=1.9,v.add(me);const K=new Be(2,2.9,36),Q=new I({color:5815551,side:Pe,transparent:!0,opacity:.8}),j=new y(K,Q);j.rotation.x=Math.PI/2,j.position.y=.7,v.add(j);const Z=new I({color:8769279,side:Pe,transparent:!0,opacity:.6}),F=new y(K,Z);F.rotation.x=Math.PI/2,F.position.y=.75,v.add(F),p.add(v);const he=U(a.lat,a.lng,D);v.position.copy(he),v.quaternion.setFromUnitVectors(new O(0,1,0),he.clone().normalize()),p.rotation.y=c.current,p.rotation.x=u.current;const ve=r=>{r.preventDefault(),X()},pe=()=>{Y()};t.domElement.addEventListener("webglcontextlost",ve),t.domElement.addEventListener("webglcontextrestored",pe);const Ce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let g=null,G=!0,T=0;const ge=()=>{if(!G||document.hidden){g=null;return}if(!Ce){T+=.022;const r=1+.1*Math.sin(T*2.5);J.scale.set(r,r,r);const l=T*.42%1,f=1+l*2.1;j.scale.set(f,f,f),Q.opacity=.72*(1-l);const ye=(T*.42+.5)%1,ee=1+ye*2.1;F.scale.set(ee,ee,ee),Z.opacity=.55*(1-ye)}if(q.current){N.current=(N.current+.08)%24;const r=new Date(Date.now()+N.current*36e5);_(r)}V.current||(Math.abs(d.current.x)>2e-4||Math.abs(d.current.y)>2e-4?(c.current+=d.current.x,u.current=Math.max(-Math.PI/2.4,Math.min(Math.PI/2.4,u.current+d.current.y)),d.current.x*=.93,d.current.y*=.93,b.current=c.current,P.current=u.current):(c.current+=(b.current-c.current)*.08,u.current+=(P.current-u.current)*.08)),p.rotation.y=c.current,p.rotation.x=u.current,t.render(re,R),g=requestAnimationFrame(ge)},Y=()=>{g===null&&G&&!document.hidden&&(g=requestAnimationFrame(ge))},X=()=>{g!==null&&(cancelAnimationFrame(g),g=null)},fe=new IntersectionObserver(r=>{var l;G=((l=r[0])==null?void 0:l.isIntersecting)??!0,G?Y():X()},{threshold:.02});fe.observe(e);const we=()=>{document.hidden?X():Y()};document.addEventListener("visibilitychange",we),Y();const Ee=()=>{if(!e)return;const r=e.clientWidth,l=e.clientHeight;if(r===0||l===0)return;const f=r/l;R.aspect=f,R.position.set(0,0,f<1?E/f:E),R.updateProjectionMatrix(),t.setSize(r,l)},xe=new ResizeObserver(Ee);return xe.observe(e),()=>{window.clearInterval(ze),document.removeEventListener("visibilitychange",we),fe.disconnect(),xe.disconnect(),X(),t.domElement.removeEventListener("webglcontextlost",ve),t.domElement.removeEventListener("webglcontextrestored",pe),e.contains(t.domElement)&&e.removeChild(t.domElement),t.dispose(),oe.dispose(),ae.dispose(),$.dispose(),se.dispose(),ie.dispose(),ce.dispose(),le.dispose(),ue.dispose(),de.dispose(),K.dispose(),Q.dispose(),Z.dispose()}},[]);const De=e=>{V.current=!0,S(!0),d.current={x:0,y:0},z.current={x:e.clientX,y:e.clientY},e.currentTarget.setPointerCapture(e.pointerId)},Le=e=>{if(!V.current)return;const t=e.clientX-z.current.x,i=e.clientY-z.current.y,s=t*.0055,x=i*.0055;c.current+=s,u.current=Math.max(-Math.PI/2.4,Math.min(Math.PI/2.4,u.current+x)),b.current=c.current,P.current=u.current,d.current={x:s*.85,y:x*.85},z.current={x:e.clientX,y:e.clientY}},ne=e=>{V.current=!1,S(!1);const{rotY:t,rotX:i}=B(te.current);let s=(t-c.current)%(2*Math.PI);s>Math.PI&&(s-=2*Math.PI),s<-Math.PI&&(s+=2*Math.PI),b.current=c.current+s,P.current=i,d.current={x:0,y:0};try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}};return Ie?null:o.jsx("section",{className:"globe-section","aria-label":h.ariaLabel,children:o.jsxs("div",{className:"globe-frame",children:[o.jsxs("div",{className:"globe-hud-top",children:[o.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"0.45rem",flexWrap:"wrap"},children:[o.jsxs("span",{className:"globe-pill",children:[o.jsx(Fe,{size:13,style:{color:"var(--status-solar)"},"aria-hidden":"true"}),o.jsx("span",{children:h.solarTerminator})]}),o.jsxs("button",{type:"button",className:"globe-pill",onClick:()=>Re(e=>!e),style:{cursor:"pointer",color:m?"var(--accent-primary)":"var(--ink-secondary)",borderColor:m?"var(--accent-border)":"var(--border-subtle)"},children:[m?o.jsx(qe,{size:12,"aria-hidden":"true"}):o.jsx(He,{size:12,"aria-hidden":"true"}),o.jsx("span",{children:m?h.stop24h:h.simulate24h})]})]}),o.jsxs("span",{className:"globe-pill",children:[o.jsx(Ge,{size:13,style:{color:"var(--accent-primary)"},"aria-hidden":"true"}),o.jsxs("span",{children:[Te(a,w)," · ",a.lat.toFixed(1),"°, ",a.lng.toFixed(1),"°"]})]})]}),o.jsx("div",{ref:M,className:"globe-canvas-wrap",onPointerDown:De,onPointerMove:Le,onPointerUp:ne,onPointerCancel:ne,style:{cursor:W?"grabbing":"grab"},title:A.hero.dragGlobe})]})})};export{et as RealisticEarthGlobe};
