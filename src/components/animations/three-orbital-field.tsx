"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeOrbitalFieldProps {
  paused?: boolean;
  className?: string;
}

/**
 * Interactive Three.js WebGL neural-mesh and orbital wireframe backdrop.
 * Respects prefers-reduced-motion and cleans up all GPU buffers on unmount.
 */
export function ThreeOrbitalField({
  paused = false,
  className = "",
}: ThreeOrbitalFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 11;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Soft floating neural particle cloud
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color("#60A5FA"),
      new THREE.Color("#38BDF8"),
      new THREE.Color("#93C5FD"),
      new THREE.Color("#CBD5E1"),
    ];

    for (let i = 0; i < particleCount; i++) {
      const radius = 3.2 + Math.random() * 5.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * 0.85;

      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = Math.sin(theta) * radius * 0.72 + phi;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4.5;

      const color = palette[i % palette.length];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    // Subtle 3D tilted orbital torus rings
    const ringGeo1 = new THREE.TorusGeometry(4.4, 0.012, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: "#93C5FD",
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = 0.25;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(5.8, 0.01, 12, 140);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: "#BFDBFE",
      transparent: true,
      opacity: 0.3,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.y = -0.35;
    rootGroup.add(ring2);

    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // Render initial static frame immediately
    renderer.render(scene, camera);

    let rafId = 0;
    const timer = new THREE.Timer();
    timer.connect(document);

      const tick = (timestamp: number) => {
        if (!renderer) return;
        timer.update(timestamp);
        if (!pausedRef.current && !prefersReducedMotion) {
          const t = timer.getElapsed();
          particles.rotation.z = t * 0.035;
          particles.rotation.y = t * 0.02;
          ring1.rotation.z = t * 0.09;
          ring2.rotation.z = -t * 0.065;

          rootGroup.rotation.y += (pointerX * 0.35 - rootGroup.rotation.y) * 0.04;
          rootGroup.rotation.x += (-pointerY * 0.25 - rootGroup.rotation.x) * 0.04;

          renderer.render(scene, camera);
        }
        rafId = window.requestAnimationFrame(tick);
      };

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }

      return () => {
        window.cancelAnimationFrame(rafId);
        timer.dispose();
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("resize", handleResize);

        particleGeo.dispose();
        particleMat.dispose();
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();

        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
