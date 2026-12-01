import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sun, Compass, Play, Pause } from 'lucide-react';
import { City } from '../data/cities';
import { getSubsolarPoint } from '../lib/timeEngine';
import { useLanguage, getTranslatedCity } from '../lib/i18n.tsx';

interface RealisticEarthGlobeProps {
  city: City;
  onSelectCity?: (city: City, source?: string) => void;
}

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const latRad = lat * (Math.PI / 180);
  const lngRad = lng * (Math.PI / 180);
  const x = radius * Math.cos(latRad) * Math.cos(lngRad);
  const y = radius * Math.sin(latRad);
  const z = -radius * Math.cos(latRad) * Math.sin(lngRad);
  return new THREE.Vector3(x, y, z);
}

export const RealisticEarthGlobe: React.FC<RealisticEarthGlobeProps> = ({ city }) => {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSimulating24h, setIsSimulating24h] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const globeRadius = 96;

  const getTargetAngles = (targetCity: City) => {
    const latRad = targetCity.lat * (Math.PI / 180);
    const lngRad = targetCity.lng * (Math.PI / 180);
    return {
      rotY: -lngRad - Math.PI / 2,
      rotX: Math.max(-Math.PI / 2.6, Math.min(Math.PI / 2.6, latRad))
    };
  };

  const initialAngles = getTargetAngles(city);
  const targetRotYRef = useRef<number>(initialAngles.rotY);
  const targetRotXRef = useRef<number>(initialAngles.rotX);
  const rotYRef = useRef<number>(initialAngles.rotY);
  const rotXRef = useRef<number>(initialAngles.rotX);
  const velocityRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const prevPointerRef = useRef({ x: 0, y: 0 });
  const isSimulatingRef = useRef(false);
  const simOffsetHoursRef = useRef(0);
  const cityRef = useRef<City>(city);
  cityRef.current = city;

  const pinGroupRef = useRef<THREE.Group | null>(null);
  const sunDirRef = useRef<THREE.Vector3>(new THREE.Vector3(1, 0, 0));

  useEffect(() => {
    isSimulatingRef.current = isSimulating24h;
    if (!isSimulating24h) {
      simOffsetHoursRef.current = 0;
      const subsolar = getSubsolarPoint(new Date());
      sunDirRef.current.copy(latLngToVector3(subsolar.lat, subsolar.lng, 1).normalize());
    }
  }, [isSimulating24h]);

  // Center and pulse smoothly on the selected city
  useEffect(() => {
    const { rotY: newTargetY, rotX: newTargetX } = getTargetAngles(city);
    let diffY = (newTargetY - rotYRef.current) % (2 * Math.PI);
    if (diffY > Math.PI) diffY -= 2 * Math.PI;
    if (diffY < -Math.PI) diffY += 2 * Math.PI;

    targetRotYRef.current = rotYRef.current + diffY;
    targetRotXRef.current = newTargetX;
    velocityRef.current = { x: 0, y: 0 };

    if (pinGroupRef.current) {
      const pos = latLngToVector3(city.lat, city.lng, globeRadius);
      pinGroupRef.current.position.copy(pos);
      pinGroupRef.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize());
    }
  }, [city]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = mount.clientWidth || 600;
    const height = mount.clientHeight || 420;
    const initialAspect = width / height;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, initialAspect, 0.1, 1000);
    const baseDistance = 300;
    camera.position.set(0, 0, initialAspect < 1 ? baseDistance / initialAspect : baseDistance);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const updateSunDirection = (date: Date = new Date()) => {
      const subsolar = getSubsolarPoint(date);
      sunDirRef.current.copy(latLngToVector3(subsolar.lat, subsolar.lng, 1).normalize());
    };
    updateSunDirection();

    const earthGeometry = new THREE.SphereGeometry(globeRadius, 72, 72);
    const baseUrl = import.meta.env.BASE_URL.endsWith('/')
      ? import.meta.env.BASE_URL
      : `${import.meta.env.BASE_URL}/`;
    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load(
      `${baseUrl}earth-blue-marble.jpg`,
      undefined,
      undefined,
      () => console.warn('Earth texture failed to load')
    );
    earthTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    // Custom Day/Twilight/Moonlit-Night Solar Shader so geography stays
    // crisply legible even on the night side while preserving the real solar terminator.
    const earthMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: earthTexture },
        uSunDir: { value: sunDirRef.current }
      },
      vertexShader: `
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
      `,
      fragmentShader: `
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
      `
    });

    const earthMesh = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(earthMesh);

    const sunInterval = window.setInterval(() => {
      if (!isSimulatingRef.current) updateSunDirection();
    }, 60000);

    const atmoGeo = new THREE.SphereGeometry(globeRadius * 1.022, 48, 48);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x58bcff,
      transparent: true,
      opacity: 0.11,
      side: THREE.BackSide
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    earthMesh.add(atmoMesh);

    // Single Precision Pulsing Beacon for the Active Selected City
    const pinGroup = new THREE.Group();
    pinGroupRef.current = pinGroup;

    // Outer luminous sky sphere (sized to stay sharp without obscuring islands)
    const beaconOuterGeo = new THREE.SphereGeometry(2.1, 24, 24);
    const beaconOuterMat = new THREE.MeshBasicMaterial({ color: 0x58bcff });
    const beaconOuter = new THREE.Mesh(beaconOuterGeo, beaconOuterMat);
    beaconOuter.position.y = 1.4;
    pinGroup.add(beaconOuter);

    // Crisp white inner core for high contrast on both day & night sides
    const beaconInnerGeo = new THREE.SphereGeometry(1.1, 20, 20);
    const beaconInnerMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const beaconInner = new THREE.Mesh(beaconInnerGeo, beaconInnerMat);
    beaconInner.position.y = 1.9;
    pinGroup.add(beaconInner);

    // Two concentric pulsing waves
    const ringGeo = new THREE.RingGeometry(2.0, 2.9, 36);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x58bcff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8
    });
    const ringMesh1 = new THREE.Mesh(ringGeo, ringMat1);
    ringMesh1.rotation.x = Math.PI / 2;
    ringMesh1.position.y = 0.7;
    pinGroup.add(ringMesh1);

    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x85ceff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6
    });
    const ringMesh2 = new THREE.Mesh(ringGeo, ringMat2);
    ringMesh2.rotation.x = Math.PI / 2;
    ringMesh2.position.y = 0.75;
    pinGroup.add(ringMesh2);

    earthMesh.add(pinGroup);

    const initPos = latLngToVector3(city.lat, city.lng, globeRadius);
    pinGroup.position.copy(initPos);
    pinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), initPos.clone().normalize());

    earthMesh.rotation.y = rotYRef.current;
    earthMesh.rotation.x = rotXRef.current;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      stopLoop();
    };
    const handleContextRestored = () => {
      startLoop();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId: number | null = null;
    let isVisible = true;
    let pulseTime = 0;

    const animate = () => {
      if (!isVisible || document.hidden) {
        animationFrameId = null;
        return;
      }

      if (!prefersReducedMotion) {
        pulseTime += 0.022;
        const corePulse = 1 + 0.1 * Math.sin(pulseTime * 2.5);
        beaconOuter.scale.set(corePulse, corePulse, corePulse);

        const wave1 = (pulseTime * 0.42) % 1;
        const scale1 = 1 + wave1 * 2.1;
        ringMesh1.scale.set(scale1, scale1, scale1);
        ringMat1.opacity = 0.72 * (1 - wave1);

        const wave2 = ((pulseTime * 0.42) + 0.5) % 1;
        const scale2 = 1 + wave2 * 2.1;
        ringMesh2.scale.set(scale2, scale2, scale2);
        ringMat2.opacity = 0.55 * (1 - wave2);
      }

      if (isSimulatingRef.current) {
        simOffsetHoursRef.current = (simOffsetHoursRef.current + 0.08) % 24;
        const simDate = new Date(Date.now() + simOffsetHoursRef.current * 3600_000);
        updateSunDirection(simDate);
      }

      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current.x) > 0.0002 || Math.abs(velocityRef.current.y) > 0.0002) {
          rotYRef.current += velocityRef.current.x;
          rotXRef.current = Math.max(-Math.PI / 2.4, Math.min(Math.PI / 2.4, rotXRef.current + velocityRef.current.y));
          velocityRef.current.x *= 0.93;
          velocityRef.current.y *= 0.93;
          targetRotYRef.current = rotYRef.current;
          targetRotXRef.current = rotXRef.current;
        } else {
          rotYRef.current += (targetRotYRef.current - rotYRef.current) * 0.08;
          rotXRef.current += (targetRotXRef.current - rotXRef.current) * 0.08;
        }
      }

      earthMesh.rotation.y = rotYRef.current;
      earthMesh.rotation.x = rotXRef.current;
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (animationFrameId === null && isVisible && !document.hidden) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    io.observe(mount);

    const onVisChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisChange);

    startLoop();

    const updateDimensions = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      const aspect = w / h;
      camera.aspect = aspect;
      camera.position.set(0, 0, aspect < 1 ? baseDistance / aspect : baseDistance);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const ro = new ResizeObserver(updateDimensions);
    ro.observe(mount);

    return () => {
      window.clearInterval(sunInterval);
      document.removeEventListener('visibilitychange', onVisChange);
      io.disconnect();
      ro.disconnect();
      stopLoop();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      earthGeometry.dispose();
      earthMaterial.dispose();
      earthTexture.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      beaconOuterGeo.dispose();
      beaconOuterMat.dispose();
      beaconInnerGeo.dispose();
      beaconInnerMat.dispose();
      ringGeo.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    velocityRef.current = { x: 0, y: 0 };
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - prevPointerRef.current.x;
    const dy = e.clientY - prevPointerRef.current.y;

    const rotDeltaY = dx * 0.0055;
    const rotDeltaX = dy * 0.0055;
    rotYRef.current += rotDeltaY;
    rotXRef.current = Math.max(-Math.PI / 2.4, Math.min(Math.PI / 2.4, rotXRef.current + rotDeltaX));
    targetRotYRef.current = rotYRef.current;
    targetRotXRef.current = rotXRef.current;
    velocityRef.current = { x: rotDeltaY * 0.85, y: rotDeltaX * 0.85 };
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    setIsDragging(false);
    // Snap back: re-anchor the globe on the selected city (shortest path)
    const { rotY: anchorY, rotX: anchorX } = getTargetAngles(cityRef.current);
    let diffY = (anchorY - rotYRef.current) % (2 * Math.PI);
    if (diffY > Math.PI) diffY -= 2 * Math.PI;
    if (diffY < -Math.PI) diffY += 2 * Math.PI;
    targetRotYRef.current = rotYRef.current + diffY;
    targetRotXRef.current = anchorX;
    velocityRef.current = { x: 0, y: 0 };
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  if (webglFailed) return null;

  return (
    <section className="globe-section" aria-label={isEn ? 'Interactive Solar Earth Globe' : 'Globo Solar Interactivo'}>
      <div className="globe-frame">
        <div className="globe-hud-top">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span className="globe-pill">
              <Sun size={13} style={{ color: 'var(--status-solar)' }} aria-hidden="true" />
              <span>{isEn ? 'Real-time Solar Terminator' : 'Terminador solar en vivo'}</span>
            </span>
            <button
              type="button"
              className="globe-pill"
              onClick={() => setIsSimulating24h((prev) => !prev)}
              style={{
                cursor: 'pointer',
                color: isSimulating24h ? 'var(--accent-primary)' : 'var(--ink-secondary)',
                borderColor: isSimulating24h ? 'var(--accent-border)' : 'var(--border-subtle)'
              }}
            >
              {isSimulating24h ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
              <span>{isSimulating24h ? (isEn ? 'Stop 24h' : 'Detener 24h') : (isEn ? 'Simulate 24h' : 'Simular 24h')}</span>
            </button>
          </div>

          <span className="globe-pill">
            <Compass size={13} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <span>
              {getTranslatedCity(city, language)} · {city.lat.toFixed(1)}°, {city.lng.toFixed(1)}°
            </span>
          </span>
        </div>

        <div
          ref={mountRef}
          className="globe-canvas-wrap"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            cursor: isDragging ? 'grabbing' : 'grab'
          }}
          title={isEn ? 'Drag to rotate Earth in 3D' : 'Arrastra para rotar la Tierra en 3D'}
        />
      </div>
    </section>
  );
};
