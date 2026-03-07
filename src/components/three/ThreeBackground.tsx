/**
 * @file components/three/ThreeBackground.tsx
 * @description Animated 3D torus knot with gold spark particles — rendered via Three.js.
 *
 * ARCHITECTURE:
 * ─────────────
 * This component manages the entire Three.js lifecycle within React:
 *   1. MOUNT:  Creates scene, camera, renderer, geometry, particles, and lights
 *   2. RENDER: Runs a requestAnimationFrame loop for continuous animation
 *   3. RESIZE: Responds to window resize events to maintain aspect ratio
 *   4. UNMOUNT: Disposes all Three.js resources to prevent GPU memory leaks
 *
 * WHY useRef + useEffect?
 * ───────────────────────
 * Three.js is imperative (it mutates a canvas directly), while React is
 * declarative. The bridge between these paradigms is:
 *   - useRef: holds a reference to the host <div> without triggering re-renders
 *   - useEffect: runs imperative setup/teardown as a side effect
 *
 * PERFORMANCE NOTES:
 * ──────────────────
 *   - Pixel ratio is capped at 2 to avoid GPU strain on high-DPI screens
 *   - Spark count (100) is tuned for smooth 60fps on mid-range hardware
 *   - Mouse interaction uses raw event listener (not React state) to avoid re-renders
 *
 * @returns A div container that Three.js renders into via WebGL
 */

import { useRef, useEffect } from 'react';
import * as THREE from 'three';

export const ThreeBackground: React.FC = () => {
    /** Ref to the DOM element that will host the Three.js canvas */
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        /* ─── Scene Setup ─── */
        const scene = new THREE.Scene();
        /**
         * Exponential fog matched to white background (0xffffff).
         * Density of 0.002 gently fades distant objects, adding depth
         * without making the wireframe disappear entirely.
         */
        scene.fog = new THREE.FogExp2(0xffffff, 0.002);

        let width = container.clientWidth;
        let height = container.clientHeight;

        /* Perspective camera: 75° FOV is wide enough to feel immersive */
        const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        camera.position.z = 30; // Pull back to see the full torus knot

        /* WebGL renderer with anti-aliasing for smooth wireframe edges */
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap at 2x
        renderer.setClearColor(0xffffff, 1); // Match page background

        container.appendChild(renderer.domElement);

        /* ─── Main Geometry: Torus Knot ─── */
        /**
         * TorusKnotGeometry(radius, tube, tubularSegments, radialSegments)
         *   - radius: 9 (overall size)
         *   - tube: 2.5 (thickness of the "rope")
         *   - tubularSegments: 120 (smoothness along the knot path)
         *   - radialSegments: 16 (smoothness of the cross-section circle)
         */
        const geometry = new THREE.TorusKnotGeometry(9, 2.5, 120, 16);

        /**
         * MeshPhysicalMaterial in wireframe mode creates the signature
         * technical/architectural look. Low opacity (0.3) keeps it subtle
         * so it doesn't overpower the page content.
         */
        const material = new THREE.MeshPhysicalMaterial({
            color: 0x888888,
            emissive: 0x000000,
            metalness: 0.5,
            roughness: 0.1,
            wireframe: true,
            transparent: true,
            opacity: 0.3,
        });

        const torusKnot = new THREE.Mesh(geometry, material);
        scene.add(torusKnot);

        /* ─── Particle System: Gold Sparks ─── */
        const sparkCount = 100;
        /** Small triangle geometry (3 segments) renders faster than circles */
        const sparkGeo = new THREE.CircleGeometry(0.15, 3);
        const sparkMat = new THREE.MeshBasicMaterial({
            color: 0xd4af37, // Gold color
            side: THREE.DoubleSide,
            blending: THREE.NormalBlending,
            transparent: true,
            opacity: 1,
            depthTest: false, // Always visible, even "inside" the wireframe
        });

        /**
         * InstancedMesh renders all 100 sparks in a SINGLE draw call.
         * Without instancing, each spark would be a separate draw call,
         * which would tank performance at 60fps.
         */
        const sparks = new THREE.InstancedMesh(sparkGeo, sparkMat, sparkCount);
        torusKnot.add(sparks); // Parent to torus so they rotate together

        /* ── Spark Animation Data ── */
        const dummy = new THREE.Object3D();
        const radialSegments = 16;
        const tubularSegments = 120;

        /** Each spark has its own speed, progress, and path lane */
        const sparkData = Array.from({ length: sparkCount }, () => ({
            speed: 0.001 + Math.random() * 0.002,
            progress: Math.random(), // Start at random positions along the knot
            pathIndex: Math.floor(Math.random() * radialSegments),
        }));

        const posAttribute = geometry.attributes.position;
        const stride = radialSegments + 1;
        const v1 = new THREE.Vector3();
        const v2 = new THREE.Vector3();

        /**
         * Updates all spark positions along the torus knot surface.
         * Each spark travels along its assigned path lane, interpolating
         * between vertices for smooth movement.
         */
        function updateSparks(): void {
            sparkData.forEach((spark, i) => {
                spark.progress += spark.speed;
                if (spark.progress >= 1) spark.progress = 0;

                const exactInd = spark.progress * tubularSegments;
                const u = Math.floor(exactInd);
                const nextU = (u + 1) % tubularSegments;
                const v = spark.pathIndex;

                const idx1 = (u * stride + v) * 3;
                const idx2 = (nextU * stride + v) * 3;

                v1.fromArray(posAttribute.array, idx1);
                v2.fromArray(posAttribute.array, idx2);
                v1.lerp(v2, exactInd - u); // Interpolate between vertices

                dummy.position.copy(v1);
                dummy.lookAt(v2);
                dummy.updateMatrix();
                sparks.setMatrixAt(i, dummy.matrix);
            });
            sparks.instanceMatrix.needsUpdate = true;
        }

        /* ─── Lighting ─── */
        /** Ambient light ensures the wireframe is visible from all angles */
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        /** Gold-tinted point light adds warm highlights matching the spark color */
        const goldLight = new THREE.PointLight(0xd4af37, 1, 50);
        goldLight.position.set(10, 10, 10);
        scene.add(goldLight);

        /* ─── Mouse Interaction ─── */
        /**
         * Track mouse position for subtle parallax rotation.
         * Raw variables (not React state) to avoid re-renders.
         * The 0.0005 multiplier creates very gentle rotation.
         */
        let mouseX = 0;
        let mouseY = 0;
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;

        function onMouseMove(e: MouseEvent): void {
            mouseX = (e.clientX - windowHalfX) * 0.0005;
            mouseY = (e.clientY - windowHalfY) * 0.0005;
        }

        document.addEventListener('mousemove', onMouseMove);

        /* ─── Animation Loop ─── */
        let animationId: number;

        function animate(): void {
            animationId = requestAnimationFrame(animate);

            /**
             * Smooth rotation tracking:
             * 0.05 = lerp factor (5% per frame towards target)
             * 0.002 / 0.001 = base rotation speed (constant spin)
             */
            torusKnot.rotation.y += 0.05 * (mouseX * 0.5 - torusKnot.rotation.y) + 0.002;
            torusKnot.rotation.x += 0.05 * (mouseY * 0.5 - torusKnot.rotation.x) + 0.001;

            updateSparks();
            renderer.render(scene, camera);
        }

        animate();

        /* ─── Resize Handler ─── */
        function onResize(): void {
            const el = containerRef.current;
            if (!el) return;
            width = el.clientWidth;
            height = el.clientHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        }

        window.addEventListener('resize', onResize);

        /* ─── Cleanup (Critical for preventing GPU memory leaks) ─── */
        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', onResize);
            document.removeEventListener('mousemove', onMouseMove);

            /* Dispose Three.js objects to free GPU memory */
            geometry.dispose();
            material.dispose();
            sparkGeo.dispose();
            sparkMat.dispose();

            /* Remove the canvas from the DOM */
            if (container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
            renderer.dispose();
        };
    }, []); // Empty deps = run once on mount

    /**
     * The container div has id="canvas-container" so the CSS in index.css
     * can position it absolutely within the hero section.
     */
    return <div ref={containerRef} id="canvas-container" />;
};
