'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrambleIn } from '@/lib/scramble';

gsap.registerPlugin(ScrollTrigger);

const BRASS    = 0xd4b97e;
const BRASS_DIM = 0x8a7040;
const SILK     = 0xc8bfb0;

const ROOMS: { label: string; x: number; z: number; w: number; d: number }[] = [
  { label: 'Living Room',  x: 0,    z: 0,    w: 8,   d: 6  },
  { label: 'Master Suite', x: 9.5,  z: 0,    w: 6,   d: 6  },
  { label: 'Kitchen',      x: 0,    z: 7.5,  w: 5,   d: 4  },
  { label: 'Dining',       x: 6,    z: 7.5,  w: 5,   d: 4  },
  { label: 'Study',        x: 12,   z: 7.5,  w: 3.5, d: 4  },
  { label: 'Pool Deck',    x: -6,   z: 0,    w: 4,   d: 10 },
];

function buildScene(canvas: HTMLCanvasElement) {
  const W = canvas.clientWidth;
  const H = canvas.clientHeight;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H, false);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(28, W / H, 0.1, 200);
  camera.position.set(10, 22, 22);
  camera.lookAt(4, 0, 4);

  const gridHelper = new THREE.GridHelper(40, 40, BRASS_DIM, BRASS_DIM);
  (gridHelper.material as THREE.Material).opacity = 0.12;
  (gridHelper.material as THREE.Material).transparent = true;
  scene.add(gridHelper);

  const group = new THREE.Group();
  ROOMS.forEach(room => {
    const geo = new THREE.BoxGeometry(room.w, 0.05, room.d);
    const edges = new THREE.EdgesGeometry(geo);
    const line = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: BRASS, transparent: true, opacity: 0.7 })
    );
    line.position.set(room.x + room.w / 2, 0, room.z + room.d / 2);
    group.add(line);

    const wallGeo = new THREE.BoxGeometry(room.w, 1.8, room.d);
    const wallEdge = new THREE.EdgesGeometry(wallGeo);
    const wallLine = new THREE.LineSegments(
      wallEdge,
      new THREE.LineBasicMaterial({ color: BRASS, transparent: true, opacity: 0.18 })
    );
    wallLine.position.set(room.x + room.w / 2, 0.9, room.z + room.d / 2);
    group.add(wallLine);
  });

  const compassMat = new THREE.LineBasicMaterial({ color: SILK, transparent: true, opacity: 0.18 });
  [0, 90, 180, 270].forEach(deg => {
    const pts = [new THREE.Vector3(0, 0.01, 0), new THREE.Vector3(
      Math.sin(deg * Math.PI / 180) * 18, 0.01, Math.cos(deg * Math.PI / 180) * 18
    )];
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), compassMat));
  });

  const chMat = new THREE.LineBasicMaterial({ color: BRASS, transparent: true, opacity: 0.3 });
  const ch1 = new THREE.Line(new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-1, 0.01, 4), new THREE.Vector3(9, 0.01, 4)
  ]), chMat);
  const ch2 = new THREE.Line(new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(4, 0.01, -1), new THREE.Vector3(4, 0.01, 9)
  ]), chMat);
  group.add(ch1, ch2);
  scene.add(group);

  let isPointerDown = false;
  let startX = 0;
  let rotY = 0;
  let autoRotate = true;
  let autoRotateTimeout: ReturnType<typeof setTimeout>;

  canvas.addEventListener('pointerdown', e => {
    isPointerDown = true; startX = e.clientX; autoRotate = false;
    clearTimeout(autoRotateTimeout);
  });
  window.addEventListener('pointerup', () => {
    if (!isPointerDown) return;
    isPointerDown = false;
    autoRotateTimeout = setTimeout(() => { autoRotate = true; }, 2200);
  });
  window.addEventListener('pointermove', e => {
    if (!isPointerDown) return;
    const dx = (e.clientX - startX) * 0.005;
    rotY += dx; startX = e.clientX;
    group.rotation.y = rotY;
  });

  const onResize = () => {
    const w = canvas.clientWidth; const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', onResize);

  let rafId: number;
  const tick = () => {
    rafId = requestAnimationFrame(tick);
    if (autoRotate) { rotY += 0.003; group.rotation.y = rotY; }
    renderer.render(scene, camera);
  };
  tick();

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    renderer.dispose();
  };
}

export function REBlueprintViewer() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headRef    = useRef<HTMLHeadingElement>(null);
  const bodyRef    = useRef<HTMLParagraphElement>(null);
  const canvasWrap = useRef<HTMLDivElement>(null);
  const initiated  = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          if (eyebrowRef.current) scrambleIn(eyebrowRef.current, 'Floor Plan · Aravalli Estate', 800);

          if (headRef.current) {
            gsap.fromTo(headRef.current,
              { clipPath: 'inset(0 0 100% 0)', y: '24px' },
              { clipPath: 'inset(0 0 0% 0)', y: '0px', duration: 0.95, ease: 'power3.out', delay: 0.2 });
          }

          gsap.fromTo(bodyRef.current,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: 0.55 });

          if (canvasWrap.current) {
            gsap.fromTo(canvasWrap.current,
              { opacity: 0, scale: 0.97 },
              { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out', delay: 0.4 });
          }

          if (!initiated.current && canvasRef.current) {
            initiated.current = true;
            buildScene(canvasRef.current);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="blueprint"
      style={{
        background: 'var(--obsidian-1000)',
        borderTop: '1px solid var(--hairline)',
        padding: 'clamp(72px, 9vw, 112px) clamp(20px, 3vw, 32px)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>

        <div style={{ marginBottom: '48px' }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
            display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '20px',
          }}>
            <span style={{ width: '24px', height: '1px', background: 'var(--brass-400)' }} />
            <span ref={eyebrowRef}>Floor Plan · Aravalli Estate</span>
          </div>

          <div className="re-line-clip">
            <h2
              ref={headRef}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 300,
                fontSize: 'clamp(28px, 4vw, 52px)',
                lineHeight: 1.05, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: 0,
              }}
            >
              The architecture, in three dimensions.
            </h2>
          </div>

          <p
            ref={bodyRef}
            style={{
              fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: 1.75,
              color: 'var(--silk-400)', maxWidth: '52ch', marginTop: '20px', opacity: 0,
            }}
          >
            Drag to rotate. Each volume is drawn to exact specification -
            structural walls, sightlines, and circulation paths verified
            against the approved municipal drawings.
          </p>
        </div>

        <div
          ref={canvasWrap}
          style={{
            position: 'relative', width: '100%',
            height: 'clamp(360px, 48vw, 620px)',
            background: 'rgba(14,16,20,0.6)',
            border: '1px solid var(--glass-border)', borderRadius: '2px',
            overflow: 'hidden', opacity: 0,
          }}
        >
          <canvas
            ref={canvasRef}
            style={{ width: '100%', height: '100%', display: 'block', cursor: 'grab' }}
          />

          <div style={{
            position: 'absolute', bottom: '20px', left: '24px',
            display: 'flex', flexWrap: 'wrap', gap: '8px 20px', maxWidth: '480px',
          }}>
            {ROOMS.map(r => (
              <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <span style={{ width: '12px', height: '1px', background: 'var(--brass-400)', flexShrink: 0 }} />
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: '9px',
                  letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--silk-500)',
                }}>{r.label}</span>
              </div>
            ))}
          </div>

          <div style={{
            position: 'absolute', top: '18px', right: '20px',
            fontFamily: 'var(--font-mono)', fontSize: '9px',
            letterSpacing: '0.18em', color: 'var(--silk-600)', textTransform: 'uppercase',
          }}>
            ARAVALLI ESTATE · GF · 1:200
          </div>
        </div>

      </div>
    </section>
  );
}
