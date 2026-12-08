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

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

export const ThreeBackground: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { theme, isEasterEggActive } = useTheme();

    // Store easter egg status in a ref so the animation loop can read the latest
    // value without needing to rebuild the entire Three.js scene.
    const isEasterEggActiveRef = useRef(isEasterEggActive);

    // Sync ref when context state changes
    useEffect(() => {
        isEasterEggActiveRef.current = isEasterEggActive;
    }, [isEasterEggActive]);

    /* Refs to Three.js objects so the theme-update effect can mutate them */
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const materialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
    const sparkMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
    const lightRef = useRef<THREE.PointLight | null>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(theme.three.fogColor, theme.three.fogDensity);
        sceneRef.current = scene;

        let width = container.clientWidth;
        let height = container.clientHeight;

        /* Perspective camera: 75° FOV is wide enough to feel immersive */
        const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        camera.position.z = 30; // Pull back to see the full torus knot

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        } catch {
            // Gracefully degrade when WebGL is unavailable
            return;
        }
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(theme.three.clearColor, theme.three.clearAlpha);
        rendererRef.current = renderer;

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

        const material = new THREE.MeshPhysicalMaterial({
            color: theme.three.wireframeColor,
            emissive: 0x000000,
            metalness: 0.5,
            roughness: 0.1,
            wireframe: true,
            transparent: true,
            opacity: theme.three.wireframeOpacity,
        });
        materialRef.current = material;

        const torusKnot = new THREE.Mesh(geometry, material);
        scene.add(torusKnot);

        /* ─── Particle System: Gold Sparks ─── */
        const sparkCount = 100;
        /** Small triangle geometry (3 segments) renders faster than circles */
        const sparkGeo = new THREE.CircleGeometry(0.15, 3);
        const sparkMat = new THREE.MeshBasicMaterial({
            color: theme.three.sparkColor,
            side: THREE.DoubleSide,
            blending: THREE.NormalBlending,
            transparent: true,
            opacity: 1,
            depthTest: false,
        });
        sparkMatRef.current = sparkMat;

        /**
         * InstancedMesh renders all 100 sparks in a SINGLE draw call.
         * Without instancing, each spark would be a separate draw call,
         * which would tank performance at 60fps.
         */
        // The original InstancedMesh approach is replaced by individual meshes for more complex per-spark animation.
        // const sparks = new THREE.InstancedMesh(sparkGeo, sparkMat, sparkCount);
        // torusKnot.add(sparks); // Parent to torus so they rotate together

        // For more complex per-spark animation, we'll use individual meshes
        const sparks: { mesh: THREE.Mesh; speed: number; angle: number; radius: number; baseY: number; }[] = [];
        for (let i = 0; i < sparkCount; i++) {
            const sparkMesh = new THREE.Mesh(sparkGeo, sparkMat);
            const initialY = (Math.random() - 0.5) * 20;
            sparkMesh.position.set(
                (Math.random() - 0.5) * 20,
                initialY,
                (Math.random() - 0.5) * 20
            );
            sparkMesh.scale.setScalar(Math.random() * 0.5 + 0.5);
            scene.add(sparkMesh);

            sparks.push({
                mesh: sparkMesh,
                speed: 0.005 + Math.random() * 0.01,
                angle: Math.random() * Math.PI * 2,
                radius: 5 + Math.random() * 10,
                baseY: initialY,
            });
        }

        /* ── Spark Animation Data ── */
        // The original InstancedMesh spark animation logic is no longer needed.
        // const dummy = new THREE.Object3D();
        // const radialSegments = 16;
        // const tubularSegments = 120;

        // /** Each spark has its own speed, progress, and path lane */
        // const sparkData = Array.from({ length: sparkCount }, () => ({
        //     speed: 0.001 + Math.random() * 0.002,
        //     progress: Math.random(), // Start at random positions along the knot
        //     pathIndex: Math.floor(Math.random() * radialSegments),
        // }));

        // const posAttribute = geometry.attributes.position;
        // const stride = radialSegments + 1;
        // const v1 = new THREE.Vector3();
        // const v2 = new THREE.Vector3();

        // /**
        //  * Updates all spark positions along the torus knot surface.
        //  * Each spark travels along its assigned path lane, interpolating
        //  * between vertices for smooth movement.
        //  */
        // function updateSparks(): void {
        //     sparkData.forEach((spark, i) => {
        //         spark.progress += spark.speed;
        //         if (spark.progress >= 1) spark.progress = 0;

        //         const exactInd = spark.progress * tubularSegments;
        //         const u = Math.floor(exactInd);
        //         const nextU = (u + 1) % tubularSegments;
        //         const v = spark.pathIndex;

        //         const idx1 = (u * stride + v) * 3;
        //         const idx2 = (nextU * stride + v) * 3;

        //         v1.fromArray(posAttribute.array, idx1);
        //         v2.fromArray(posAttribute.array, idx2);
        //         v1.lerp(v2, exactInd - u); // Interpolate between vertices

        //         dummy.position.copy(v1);
        //         dummy.lookAt(v2);
        //         dummy.updateMatrix();
        //         sparks.setMatrixAt(i, dummy.matrix);
        //     });
        //     sparks.instanceMatrix.needsUpdate = true;
        // }

        /* ─── Lighting ─── */
        /** Ambient light ensures the wireframe is visible from all angles */
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        const goldLight = new THREE.PointLight(theme.three.lightColor, 1, 50);
        goldLight.position.set(10, 10, 10);
        scene.add(goldLight);
        lightRef.current = goldLight;

        /* ─── Mouse Interaction ─── */
        /**
         * Track mouse position for subtle parallax rotation.
         * Raw variables (not React state) to avoid re-renders.
         * The 0.0005 multiplier creates very gentle rotation.
         */
        let mouseX = 0;
        let mouseY = 0;
        let targetMouseX = 0;
        let targetMouseY = 0;
        let windowHalfX = Math.max(window.innerWidth / 2, 1);
        let windowHalfY = Math.max(window.innerHeight / 2, 1);

        function onMouseMove(e: MouseEvent): void {
            mouseX = (e.clientX - windowHalfX) / windowHalfX; // Normalize to -1 to 1
            mouseY = (e.clientY - windowHalfY) / windowHalfY; // Normalize to -1 to 1
        }

        document.addEventListener('mousemove', onMouseMove);

        /* ─── Animation Loop ─── */
        let animationFrameId: number;

        // Create a group to hold the torus knot and lights for mouse-based tilting
        const sceneGroup = new THREE.Group();
        sceneGroup.add(torusKnot);
        sceneGroup.add(ambientLight);
        sceneGroup.add(goldLight);
        scene.add(sceneGroup);


        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);

            const isMatrix = isEasterEggActiveRef.current;
            const speedMultiplier = isMatrix ? 15 : 1; // 15x speed in Matrix mode!

            // Slow, majestic rotation (unless hacked)
            torusKnot.rotation.x += 0.001 * speedMultiplier;
            torusKnot.rotation.y += 0.002 * speedMultiplier;

            // Animate each spark particle
            sparks.forEach((spark) => {
                // Orbital rotation around the Y-axis
                spark.angle += spark.speed * speedMultiplier;
                const newX = Math.cos(spark.angle) * spark.radius;
                const newZ = Math.sin(spark.angle) * spark.radius;

                // Anchor vertical bobbing around baseY to prevent cumulative drift
                const bobY = spark.baseY + Math.sin(Date.now() * 0.002 + spark.angle) * 0.6;
                spark.mesh.position.set(newX, bobY, newZ);

                // Make sparks rotate on their own axes wildly if matrix mode is on
                if (isMatrix) {
                    spark.mesh.rotation.x += 0.1;
                    spark.mesh.rotation.y += 0.1;
                    spark.mesh.scale.setScalar(Math.random() * 2 + 1); // Jittery scale
                } else {
                    spark.mesh.scale.setScalar(1);
                }
            });

            // Smoothly ease the mouse target coordinates
            // This prevents harsh jumping if the mouse moves too fast
            targetMouseX += (mouseX - targetMouseX) * 0.05;
            targetMouseY += (mouseY - targetMouseY) * 0.05;

            // Make the entire scene subtly tilt based on mouse position
            // We rotate the main group instead of the camera to keep lighting consistent
            if (sceneGroup) {
                sceneGroup.rotation.y = (targetMouseX * Math.PI) / 8; // Max 22.5 deg rotation
                sceneGroup.rotation.x = (targetMouseY * Math.PI) / 16;
            }

            renderer.render(scene, camera);
        };

        if (prefersReduced) {
            renderer.render(scene, camera);
        } else {
            animate();
        }

        /* ─── Resize Handler ─── */
        function onResize(): void {
            const el = containerRef.current;
            if (!el) return;
            width = el.clientWidth;
            height = el.clientHeight;
            windowHalfX = Math.max(window.innerWidth / 2, 1);
            windowHalfY = Math.max(window.innerHeight / 2, 1);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
            if (prefersReduced) renderer.render(scene, camera);
        }

        window.addEventListener('resize', onResize);

        /* ─── Cleanup (Critical for preventing GPU memory leaks) ─── */
        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', onResize);
            document.removeEventListener('mousemove', onMouseMove);

            /* Dispose Three.js objects to free GPU memory */
            geometry.dispose();
            material.dispose();
            sparkGeo.dispose();
            sparkMat.dispose();
            sparks.forEach(spark => {
                spark.mesh.geometry.dispose();
                const mat = spark.mesh.material;
                if (Array.isArray(mat)) {
                    mat.forEach(m => m.dispose());
                } else {
                    mat.dispose();
                }
            });


            /* Remove the canvas from the DOM */
            if (container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
            renderer.dispose();
        };
    }, []); // eslint-disable-line react-hooks/exhaustive-deps -- init once

    /**
     * THEME REACTIVITY:
     * When the user switches theme, update Three.js colors in-place
     * (no scene recreation needed — just mutate material/light properties).
     */
    useEffect(() => {
        const t = theme.three;
        rendererRef.current?.setClearColor(t.clearColor, t.clearAlpha);
        if (sceneRef.current?.fog) {
            (sceneRef.current.fog as THREE.FogExp2).color.setHex(t.fogColor);
        }
        if (materialRef.current) {
            materialRef.current.color.setHex(t.wireframeColor);
            materialRef.current.opacity = t.wireframeOpacity;
        }
        if (sparkMatRef.current) sparkMatRef.current.color.setHex(t.sparkColor);
        if (lightRef.current) lightRef.current.color.setHex(t.lightColor);
    }, [theme]);

    return <div ref={containerRef} id="canvas-container" />;
};
