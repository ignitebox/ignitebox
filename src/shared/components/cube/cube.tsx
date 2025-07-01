"use client";

// React
import { FC, JSX, useEffect, useRef, useState } from "react";

// Libraries
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { isProduction } from "@/shared/constants/constants";

const Cube: FC = (): JSX.Element => {
    const mixerRef = useRef<THREE.AnimationMixer | null>(null);
    const { scene, animations } = useGLTF(isProduction ? "/ignitebox/models/cube.glb" : "/models/cube.glb");
    const [shouldAnimate, setShouldAnimate] = useState(true);

    // Handle browser/tab visibility and focus
    useEffect(() => {
        const handleVisibilityOrFocus = () => {
            const isActive = !document.hidden && document.hasFocus();
            setShouldAnimate(isActive);
        };

        window.addEventListener("visibilitychange", handleVisibilityOrFocus);
        window.addEventListener("focus", handleVisibilityOrFocus);
        window.addEventListener("blur", handleVisibilityOrFocus);

        handleVisibilityOrFocus();

        return () => {
            window.removeEventListener("visibilitychange", handleVisibilityOrFocus);
            window.removeEventListener("focus", handleVisibilityOrFocus);
            window.removeEventListener("blur", handleVisibilityOrFocus);
        };
    }, []);

    useEffect(() => {
        if (animations.length > 0) {
            const mixer = new THREE.AnimationMixer(scene);
            animations.forEach((clip) => mixer.clipAction(clip).play());
            mixerRef.current = mixer;
        }
    }, [animations, scene]);

    useFrame((_, delta) => {
        if (shouldAnimate) {
            mixerRef.current?.update(delta);
        }
    });

    return <primitive object={scene} scale={1} />;
};

export default Cube;
