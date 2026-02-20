import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleField({ count = 2000, blasting = false }) {
    const meshRef = useRef();
    const startTime = useRef(null);

    const { positions, velocities, colors, sizes } = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const velocities = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const sizes = new Float32Array(count);

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            // Sphere distribution
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 3 + Math.random() * 3;

            positions[i3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i3 + 2] = r * Math.cos(phi);

            // Random blast velocities
            const dir = new THREE.Vector3(positions[i3], positions[i3 + 1], positions[i3 + 2]).normalize();
            velocities[i3] = dir.x * (2 + Math.random() * 4);
            velocities[i3 + 1] = dir.y * (2 + Math.random() * 4);
            velocities[i3 + 2] = dir.z * (2 + Math.random() * 4);

            // Color between purple and cyan
            const mix = Math.random();
            colors[i3] = 0.49 * (1 - mix) + 0.0 * mix;     // R
            colors[i3 + 1] = 0.23 * (1 - mix) + 0.83 * mix; // G
            colors[i3 + 2] = 0.93 * (1 - mix) + 1.0 * mix;  // B

            sizes[i] = 0.02 + Math.random() * 0.04;
        }

        return { positions, velocities, colors, sizes };
    }, [count]);

    useFrame((state, delta) => {
        if (!meshRef.current) return;
        const geo = meshRef.current.geometry;
        const posArr = geo.attributes.position.array;
        const sizeArr = geo.attributes.size.array;

        if (blasting) {
            if (!startTime.current) startTime.current = state.clock.elapsedTime;
            const elapsed = state.clock.elapsedTime - startTime.current;
            const speed = Math.min(elapsed * 2, 1);

            for (let i = 0; i < count; i++) {
                const i3 = i * 3;
                posArr[i3] += velocities[i3] * delta * speed * 8;
                posArr[i3 + 1] += velocities[i3 + 1] * delta * speed * 8;
                posArr[i3 + 2] += velocities[i3 + 2] * delta * speed * 8;
                sizeArr[i] = Math.max(0, sizeArr[i] - delta * 0.1);
            }
        } else {
            // Gentle rotation
            const t = state.clock.elapsedTime;
            for (let i = 0; i < count; i++) {
                const i3 = i * 3;
                const x = positions[i3];
                const z = positions[i3 + 2];
                const angle = t * 0.08;
                posArr[i3] = x * Math.cos(angle) - z * Math.sin(angle);
                posArr[i3 + 2] = x * Math.sin(angle) + z * Math.cos(angle);
                // Float vertically
                posArr[i3 + 1] = positions[i3 + 1] + Math.sin(t * 0.5 + i * 0.01) * 0.15;
            }
        }

        geo.attributes.position.needsUpdate = true;
        geo.attributes.size.needsUpdate = true;
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions.slice()}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={count}
                    array={colors}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-size"
                    count={count}
                    array={sizes.slice()}
                    itemSize={1}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.04}
                vertexColors
                transparent
                opacity={blasting ? 0.6 : 0.8}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
}
