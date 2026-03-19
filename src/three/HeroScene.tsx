"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Sparkles, ContactShadows, PerspectiveCamera } from "@react-three/drei";
import { PurifierPlaceholder } from "./PurifierPlaceholder";
import { Suspense, useEffect, useState } from "react";

export default function HeroScene() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    return (
        <div className="w-full h-full absolute inset-0 z-0 pointer-events-none">
            <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 9]} fov={45} />
                <ambientLight intensity={0.6} />
                <spotLight position={[10, 15, 10]} angle={0.2} penumbra={1} intensity={1.5} castShadow />
                <pointLight position={[-10, 0, -10]} intensity={2} color="#0284c7" />

                <Suspense fallback={null}>
                    {/* Water particles effect - bubbles */}
                    <Sparkles count={150} scale={12} size={3} speed={0.4} opacity={0.6} color="#38bdf8" />
                    <Sparkles count={50} scale={8} size={6} speed={0.8} opacity={0.4} color="#bae6fd" />

                    {/* Responsive positioning: we shift the purifier to the right on large screens */}
                    <group position={[3.5, -0.5, 0]}>
                        <PurifierPlaceholder />
                        <ContactShadows position={[0, -2.5, 0]} opacity={0.6} scale={8} blur={2.5} far={4} color="#0f172a" />
                    </group>

                    <Environment preset="city" />
                </Suspense>
            </Canvas>
        </div>
    );
}
