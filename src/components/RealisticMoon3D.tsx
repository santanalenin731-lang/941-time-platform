import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface RealisticMoon3DProps {
  /** 0 = New Moon, 0.25 = First Quarter, 0.5 = Full Moon, 0.75 = Last Quarter */
  phaseFraction: number;
  /** Observer latitude in degrees (negative => Southern Hemisphere orientation) */
  latitude: number;
  ariaLabel?: string;
}

export const RealisticMoon3D: React.FC<RealisticMoon3DProps> = ({
  phaseFraction,
  latitude,
  ariaLabel = 'Interactive 3D Moon'
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  // Near-side of the Moon faces +Z when sphere UV 0.5 aligns with +Z (rotY = -PI/2)
  const baseRotY = -Math.PI / 2;
  const rotYRef = useRef(baseRotY);
  const rotXRef = useRef(0);
  const rotZRef = useRef(latitude < 0 ? Math.PI : 0);
  const targetRotZRef = useRef(latitude < 0 ? Math.PI : 0);
  const isDraggingRef = useRef(false);
  const prevPointerRef = useRef({ x: 0, y: 0 });
  const sunDirRef = useRef(new THREE.Vector3(0, 0, 1));
  const matRef = useRef<THREE.ShaderMaterial | null>(null);

  // Update sun direction from phaseFraction
  useEffect(() => {
    const angle = phaseFraction * Math.PI * 2;
    const dir = new THREE.Vector3(Math.sin(angle), 0.06, -Math.cos(angle)).normalize();
    sunDirRef.current.copy(dir);
    if (matRef.current) {
      matRef.current.uniforms.uSunDir.value.copy(dir);
    }
  }, [phaseFraction]);

  // Flip Moon orientation for Southern vs Northern Hemisphere observers
  useEffect(() => {
    targetRotZRef.current = latitude < 0 ? Math.PI : 0;
  }, [latitude]);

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

    const size = Math.min(mount.clientWidth || 260, mount.clientHeight || 260);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 500);
    camera.position.set(0, 0, 260);

    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const baseUrl = import.meta.env.BASE_URL.endsWith('/')
      ? import.meta.env.BASE_URL
      : `${import.meta.env.BASE_URL}/`;
    const textureLoader = new THREE.TextureLoader();
    const moonTexture = textureLoader.load(`${baseUrl}moon-surface.jpg`);
    moonTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const moonGeometry = new THREE.SphereGeometry(68, 64, 64);
    const moonMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: moonTexture },
        uSunDir: { value: sunDirRef.current.clone() }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        varying vec3 vViewNormal;
        varying vec3 vViewPos;

        void main() {
          vUv = uv;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vViewNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform vec3 uSunDir;

        varying vec2 vUv;
        varying vec3 vWorldNormal;
        varying vec3 vViewNormal;
        varying vec3 vViewPos;

        void main() {
          vec3 tex = texture2D(uMap, vUv).rgb;
          float hC = dot(tex, vec3(0.299, 0.587, 0.114));
          float hX = dot(texture2D(uMap, vUv + vec2(0.0018, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
          float hY = dot(texture2D(uMap, vUv + vec2(0.0, 0.0036)).rgb, vec3(0.299, 0.587, 0.114));

          vec3 N = normalize(vWorldNormal);
          vec3 sunDir = normalize(uSunDir);

          // Procedural crater micro-relief along the terminator
          vec3 up = abs(N.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 T = normalize(cross(up, N));
          vec3 B = cross(N, T);
          vec3 bumpedN = normalize(N + (hC - hX) * 2.2 * T + (hC - hY) * 2.2 * B);

          float sunDot = dot(bumpedN, sunDir);
          float lit = smoothstep(-0.04, 0.07, sunDot);
          float lambert = max(sunDot, 0.0);

          // Sunlit lunar regolith (cool silver-ivory)
          vec3 sunlit = tex * (0.42 + 0.92 * pow(lambert, 0.85)) * vec3(1.02, 1.01, 0.98);

          // Subtle Meridian-blue earthshine on the unlit lunar hemisphere
          vec3 earthshine = vec3(0.032, 0.068, 0.13) + tex * vec3(0.07, 0.115, 0.19);
          vec3 color = mix(earthshine, sunlit, lit);

          // Delicate Luminous Sky rim glow on the sunlit limb
          vec3 viewDir = normalize(vViewPos);
          vec3 viewN = normalize(vViewNormal);
          float fresnel = pow(1.0 - max(dot(viewDir, viewN), 0.0), 3.4);
          color += vec3(0.35, 0.74, 1.0) * fresnel * (0.08 + 0.14 * lit);

          gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
        }
      `
    });
    matRef.current = moonMaterial;

    const moonMesh = new THREE.Mesh(moonGeometry, moonMaterial);
    moonMesh.rotation.y = rotYRef.current;
    moonMesh.rotation.x = rotXRef.current;
    moonMesh.rotation.z = rotZRef.current;
    scene.add(moonMesh);

    let frameId: number | null = null;
    let isVisible = true;

    const animate = () => {
      if (!isVisible || document.hidden) {
        frameId = null;
        return;
      }

      if (!isDraggingRef.current) {
        rotYRef.current += (baseRotY - rotYRef.current) * 0.09;
        rotXRef.current += (0 - rotXRef.current) * 0.09;
      }
      // Smooth hemisphere flip
      rotZRef.current += (targetRotZRef.current - rotZRef.current) * 0.1;

      moonMesh.rotation.y = rotYRef.current;
      moonMesh.rotation.x = rotXRef.current;
      moonMesh.rotation.z = rotZRef.current;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    const start = () => {
      if (frameId === null && isVisible && !document.hidden) {
        frameId = requestAnimationFrame(animate);
      }
    };
    const stop = () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) start();
        else stop();
      },
      { threshold: 0.02 }
    );
    io.observe(mount);

    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', onVis);

    const ro = new ResizeObserver(() => {
      if (!mount) return;
      const s = Math.min(mount.clientWidth || 260, mount.clientHeight || 260);
      if (s > 0) renderer.setSize(s, s);
    });
    ro.observe(mount);

    start();

    return () => {
      document.removeEventListener('visibilitychange', onVis);
      io.disconnect();
      ro.disconnect();
      stop();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose();
      moonGeometry.dispose();
      moonMaterial.dispose();
      moonTexture.dispose();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - prevPointerRef.current.x;
    const dy = e.clientY - prevPointerRef.current.y;
    rotYRef.current += dx * 0.008;
    rotXRef.current = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, rotXRef.current + dy * 0.008));
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    setIsDragging(false);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  if (webglFailed) {
    return <div className="moon-3d-fallback" aria-label={ariaLabel} />;
  }

  return (
    <div
      ref={mountRef}
      className="moon-3d-stage"
      role="img"
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    />
  );
};
