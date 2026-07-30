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

      // A drifting field of wireframe solids. Each one turns on its own axis
      // at its own speed, so the pattern never repeats.
      // Spread well apart — no two shapes sit near each other, and they're
      // staggered down the page so you meet new ones as you scroll.
      const defs = [
        { geo: new THREE.IcosahedronGeometry(2.6, 0),                color: clay, pos: [-13.0,   6.0,  -6], spin: 0.34, tilt: 1.0 },
        { geo: new THREE.TorusKnotGeometry(1.5, 0.42, 64, 10, 2, 3), color: ink,  pos: [ 13.5,  -2.0,  -7], spin: 0.26, tilt: -0.7 },
        { geo: new THREE.OctahedronGeometry(1.9, 0),                 color: line, pos: [ 11.0,  10.5, -10], spin: 0.42, tilt: 0.8 },
        { geo: new THREE.DodecahedronGeometry(1.7, 0),               color: clay, pos: [-11.5,  -9.5,  -8], spin: 0.30, tilt: -1.1 },
        { geo: new THREE.TorusGeometry(1.7, 0.5, 12, 28),            color: ink,  pos: [  1.5, -14.0,  -9], spin: 0.38, tilt: 0.6 },
        { geo: new THREE.TetrahedronGeometry(1.6, 0),                color: line, pos: [-16.0,   0.0, -11], spin: 0.46, tilt: -0.9 },
        { geo: new THREE.IcosahedronGeometry(1.2, 1),                color: ink,  pos: [ 16.5,   7.5, -12], spin: 0.24, tilt: 1.2 },
        { geo: new THREE.TorusKnotGeometry(1.1, 0.34, 56, 8, 3, 4),  color: clay, pos: [ -3.0,  14.0, -11], spin: 0.28, tilt: -0.5 },
        { geo: new THREE.OctahedronGeometry(1.3, 0),                 color: ink,  pos: [  7.0,  -8.5,  -6], spin: 0.50, tilt: 0.9 },
        { geo: new THREE.ConeGeometry(1.5, 2.6, 7, 1),               color: line, pos: [ -7.5,  -3.0, -13], spin: 0.32, tilt: -1.0 },
        { geo: new THREE.TorusGeometry(1.3, 0.38, 10, 22),           color: clay, pos: [ 15.0, -11.5, -10], spin: 0.36, tilt: 0.7 },
        { geo: new THREE.IcosahedronGeometry(1.8, 0),                color: line, pos: [-14.5,  15.0, -12], spin: 0.29, tilt: -0.8 },
        { geo: new THREE.DodecahedronGeometry(1.2, 0),               color: ink,  pos: [  4.5,  19.0, -10], spin: 0.44, tilt: 1.1 },
        { geo: new THREE.TorusKnotGeometry(1.3, 0.36, 60, 9, 2, 5),  color: clay, pos: [-10.0, -18.0, -12], spin: 0.22, tilt: -0.6 },
        { geo: new THREE.OctahedronGeometry(2.1, 0),                 color: ink,  pos: [ 12.5,  19.5, -13], spin: 0.31, tilt: 0.5 },
        { geo: new THREE.TetrahedronGeometry(1.3, 0),                color: line, pos: [ -1.0, -22.0, -11], spin: 0.48, tilt: -1.2 },
      ];

      // Phones are narrow, so the field is pulled inward and the shapes are
      // printed smaller — same look, scaled to the screen.
      const use = isSmall ? defs.slice(0, 9) : defs;
      const squeezeX = isSmall ? 0.42 : 1;
      const shapeScale = isSmall ? 0.55 : 1;

      const meshes = use.map((d) => {
        const mat = new THREE.MeshBasicMaterial({
          color: d.color,
          wireframe: true,
          transparent: true,
          opacity: 0.15,
        });
        const mesh = new THREE.Mesh(d.geo, mat);
        const [x, y, z] = d.pos;
        mesh.position.set(x * squeezeX, y, z);
        mesh.scale.setScalar(shapeScale);
        mesh.userData = {
          spin: d.spin,
          tilt: d.tilt,
          baseY: y,
          seed: Math.random() * Math.PI * 2,
        };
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

      // If the visitor's system asks for less motion we don't stop entirely —
      // we just turn much more slowly, which stays comfortable to look at.
      const speed = reduceMotion ? 0.18 : 1;

      let raf = 0;
      const clock = new THREE.Clock();
      const render = () => {
        const t = clock.getElapsedTime() * speed;
        const s = scrollY * 0.0022;
        meshes.forEach((m, i) => {
          const { spin, tilt, baseY, seed } = m.userData;
          m.rotation.x = t * spin + s * (i % 2 ? 1.4 : -1);
          m.rotation.y = t * spin * 0.85 + s;
          m.rotation.z = t * spin * tilt * 0.4;
          m.position.y = baseY + Math.sin(t * 0.3 + seed) * 0.4 + s * (i % 2 ? 2.2 : -1.6);
        });
        renderer.render(scene, camera);
        raf = requestAnimationFrame(render);
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", resize);
      render();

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
