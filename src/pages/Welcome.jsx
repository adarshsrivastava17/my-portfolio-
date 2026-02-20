import { useState, useCallback, Suspense, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleField from '../components/three/ParticleField';

function CSSFallbackParticles() {
    const particles = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
    }));

    return (
        <div className="absolute inset-0 overflow-hidden">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="absolute rounded-full animate-pulse-slow"
                    style={{
                        left: `${p.left}%`,
                        top: `${p.top}%`,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        background: `linear-gradient(135deg, rgba(124,58,237,0.6), rgba(0,212,255,0.6))`,
                        animationDelay: `${p.delay}s`,
                        animationDuration: `${p.duration}s`,
                    }}
                />
            ))}
        </div>
    );
}

export default function Welcome() {
    const navigate = useNavigate();
    const [blasting, setBlasting] = useState(false);
    const [exiting, setExiting] = useState(false);
    const [canUse3D, setCanUse3D] = useState(true);

    useEffect(() => {
        const cores = navigator.hardwareConcurrency || 2;
        const isMobile = /Mobi|Android/i.test(navigator.userAgent);
        if (cores < 4 && isMobile) {
            setCanUse3D(false);
        }
    }, []);

    const handleExplore = useCallback(() => {
        setBlasting(true);
        setTimeout(() => setExiting(true), 800);
        setTimeout(() => navigate('/home'), 1600);
    }, [navigate]);

    return (
        <AnimatePresence>
            {!exiting ? (
                <motion.div
                    key="welcome"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="fixed inset-0 z-[100] bg-dark-900 flex items-center justify-center overflow-hidden"
                >
                    {/* Background gradient mesh */}
                    <div className="absolute inset-0 bg-mesh" />
                    <div className="absolute inset-0">
                        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] animate-pulse-slow" />
                        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/8 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
                    </div>

                    {/* 3D Canvas */}
                    {canUse3D ? (
                        <div className="absolute inset-0">
                            <Suspense fallback={<CSSFallbackParticles />}>
                                <Canvas
                                    camera={{ position: [0, 0, 8], fov: 60 }}
                                    dpr={[1, 1.5]}
                                    gl={{ antialias: false, alpha: true }}
                                >
                                    <ambientLight intensity={0.3} />
                                    <ParticleField count={1500} blasting={blasting} />
                                </Canvas>
                            </Suspense>
                        </div>
                    ) : (
                        <CSSFallbackParticles />
                    )}

                    {/* Center Content */}
                    <div className="relative z-10 text-center px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-4">
                                <span className="neon-text">Adarsh</span>{' '}
                                <span className="text-white">Ranjan</span>
                            </h1>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="text-gray-400 text-lg md:text-xl mb-10 font-light"
                        >
                            AI & ML Engineer • Full Stack Developer • Innovator
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 1 }}
                        >
                            <motion.button
                                onClick={handleExplore}
                                disabled={blasting}
                                whileHover={!blasting ? { scale: 1.05, boxShadow: '0 0 40px rgba(124,58,237,0.5)' } : undefined}
                                whileTap={!blasting ? { scale: 0.95 } : undefined}
                                className="relative px-10 py-4 text-lg font-display font-semibold text-white 
                  rounded-2xl overflow-hidden cursor-pointer transition-all duration-300
                  bg-gradient-to-r from-neon-purple to-accent-secondary
                  shadow-[0_0_30px_rgba(124,58,237,0.3)]
                  disabled:opacity-50"
                            >
                                <span className="relative z-10">
                                    {blasting ? 'Launching...' : 'Get Explore'}
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-accent-secondary to-neon-purple opacity-0 hover:opacity-100 transition-opacity duration-500" />
                            </motion.button>
                        </motion.div>
                    </div>

                    {/* Blast flash overlay */}
                    <AnimatePresence>
                        {blasting && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 0.5, 0] }}
                                transition={{ duration: 1.2, times: [0, 0.3, 1] }}
                                className="absolute inset-0 z-20 bg-white pointer-events-none"
                            />
                        )}
                    </AnimatePresence>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}
