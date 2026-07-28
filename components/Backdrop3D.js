"use client";

import { useEffect, useRef } from "react";

const THREE_CDN =
  "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

// Subtle 3D background: faint low-poly wireframe shapes in the site's own
// palette that drift and rotate as you scroll. Sits behind all content,
// ignores clicks, respects "reduce motion", and caps GPU cost on phones.
export default function Backdrop3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      let THREE;
      try {
        THREE = await import(/* webpackIgnore: true */ THREE_CDN);
      } catch {
        return; // CDN blocked/offline — site simply has no backdrop
      }
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.z = 14;

      const isSmall = window.innerWidth < 700;
      const ink = new THREE.Color("#57534a");
      const clay = new THREE.Color("#a4501f");
      const line = new THREE.Color("#c9c0ae");

      const defs = [
        { geo: new THREE.IcosahedronGeometry(2.6, 0), color: clay, pos: [-6.5, 3, -4], spin: 0.12 },
        { geo: new THREE.TorusKnotGeometry(1.5, 0.42, 48, 8, 2, 3), color: ink, pos: [6.8, -1, -6], spin: 0.09 },
        { geo: new THREE.OctahedronGeometry(1.9, 0), color: line, pos: [5.5, 4.5, -8], spin: 0.15 },
        { geo: new THREE.DodecahedronGeometry(1.6, 0), color: clay, pos: [-5.5, -4.5, -7], spin: 0.1 },
        { geo: new THREE.IcosahedronGeometry(1.1, 0), color: ink, pos: [0.5, -6, -5], spin: 0.14 },
      ].slice(0, isSmall ? 3 : 5);

      const meshes = defs.map((d) => {
        const mat = new THREE.MeshBasicMaterial({
          color: d.color,
          wireframe: true,
          transparent: true,
          opacity: 0.16,
        });
        const mesh = new THREE.Mesh(d.geo, mat);
        mesh.position.set(...d.pos);
        mesh.userData = { spin: d.spin, baseY: d.pos[1], seed: Math.random() * Math.PI * 2 };
        scene.add(mesh);
        return mesh;
      });

      let scrollY = window.scrollY;
      const onScroll = () => { scrollY = window.scrollY; };

      const resize = () => {
        const w = window.innerWidth, h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();

      let raf = 0;
      const clock = new THREE.Clock();
      const render = () => {
        const t = clock.getElapsedTime();
        const s = scrollY * 0.0022;
        meshes.forEach((m, i) => {
          m.rotation.x = t * m.userData.spin + s * (i % 2 ? 1.4 : -1);
          m.rotation.y = t * m.userData.spin * 0.8 + s;
          m.position.y = m.userData.baseY + Math.sin(t * 0.3 + m.userData.seed) * 0.4 + s * (i % 2 ? 2.2 : -1.6);
        });
        renderer.render(scene, camera);
        if (!reduceMotion) raf = requestAnimationFrame(render);
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", resize);
      render(); // renders once even with reduced motion (static backdrop)

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", resize);
        meshes.forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
        renderer.dispose();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, []);

  return <canvas ref={canvasRef} className="backdrop3d" aria-hidden="true" />;
}
