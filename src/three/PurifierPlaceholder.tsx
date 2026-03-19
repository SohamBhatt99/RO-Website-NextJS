"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

export function PurifierPlaceholder(props: any) {
    const group = useRef<THREE.Group>(null);

    // Rotating animation
    useFrame((state, delta) => {
        if (group.current) {
            group.current.rotation.y += delta * 0.2;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
            <group ref={group} {...props} dispose={null}>
                {/* Main Body - sleek and white/glass */}
                <mesh position={[0, 0, 0]} castShadow receiveShadow>
                    <boxGeometry args={[1.8, 3.2, 1.2]} />
                    <meshStandardMaterial color="#f8fafc" roughness={0.1} metalness={0.2} />
                </mesh>

                {/* Front Panel - Glass */}
                <mesh position={[0, 0, 0.65]}>
                    <boxGeometry args={[1.6, 3.0, 0.1]} />
                    <MeshTransmissionMaterial
                        backside
                        samples={4}
                        thickness={2}
                        chromaticAberration={0.025}
                        anisotropy={0.1}
                        distortion={0.1}
                        distortionScale={0.1}
                        temporalDistortion={0.2}
                        clearcoat={1}
                        color="#e0f2fe"
                    />
                </mesh>

                {/* Inner Filter Cylinders (visible through glass) */}
                <mesh position={[-0.4, 0.5, 0.3]}>
                    <cylinderGeometry args={[0.25, 0.25, 1.8, 32]} />
                    <meshStandardMaterial color="#0ea5e9" metalness={0.8} roughness={0.2} />
                </mesh>
                <mesh position={[0.4, 0.5, 0.3]}>
                    <cylinderGeometry args={[0.25, 0.25, 1.8, 32]} />
                    <meshStandardMaterial color="#0284c7" metalness={0.8} roughness={0.2} />
                </mesh>
                {/* RO Membrane horizontal */}
                <mesh position={[0, -0.8, 0.3]} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.2, 0.2, 1.2, 32]} />
                    <meshStandardMaterial color="#bae6fd" metalness={0.5} roughness={0.2} />
                </mesh>

                {/* Base/Tray */}
                <mesh position={[0, -1.7, 0.3]} castShadow>
                    <boxGeometry args={[1.9, 0.2, 1.4]} />
                    <meshStandardMaterial color="#cbd5e1" metalness={0.5} roughness={0.5} />
                </mesh>

                {/* Water Dispenser Spout */}
                <mesh position={[0, -1.3, 0.75]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.08, 0.08, 0.3, 16]} />
                    <meshStandardMaterial color="#f1f5f9" metalness={0.9} roughness={0.1} />
                </mesh>
            </group>
        </Float>
    );
}
