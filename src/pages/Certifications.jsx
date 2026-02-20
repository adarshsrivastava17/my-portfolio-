import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import AnimatedSection from '../components/ui/AnimatedSection';
import certificationsData from '../data/certifications';

export default function Certifications() {
    const achievements = certificationsData.filter((c) => c.type === 'achievement');
    const certs = certificationsData.filter((c) => c.type === 'certification');

    return (
        <div className="section-spacing">
            <div className="container-custom">
                <SectionHeading
                    title="Certifications & Achievements"
                    subtitle="Milestones and recognitions along my journey"
                />

                {/* Achievements */}
                {achievements.length > 0 && (
                    <div className="mb-16">
                        <h3 className="text-xl font-display font-semibold text-white mb-8 text-center">
                            🏆 Achievements
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                            {achievements.map((item, i) => (
                                <AnimatedSection key={item.title} delay={i * 0.1}>
                                    <div className="glass-card p-6 text-center group">
                                        <motion.div
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                                            style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                                        >
                                            <item.icon size={28} style={{ color: item.color }} />
                                        </motion.div>
                                        <h4 className="text-lg font-display font-semibold text-white mb-2 group-hover:neon-text transition-all duration-300">
                                            {item.title}
                                        </h4>
                                        <p className="text-neon-blue text-sm mb-3">{item.issuer}</p>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                )}

                {/* Certifications */}
                {certs.length > 0 && (
                    <div>
                        <h3 className="text-xl font-display font-semibold text-white mb-8 text-center">
                            📜 Certifications
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {certs.map((item, i) => (
                                <AnimatedSection key={item.title} delay={i * 0.1}>
                                    <div className="glass-card p-6 h-full group">
                                        <div className="flex items-start gap-4 mb-4">
                                            <div
                                                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                                style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                                            >
                                                <item.icon size={22} style={{ color: item.color }} />
                                            </div>
                                            <div>
                                                <h4 className="text-base font-display font-semibold text-white group-hover:neon-text transition-all duration-300">
                                                    {item.title}
                                                </h4>
                                                <p className="text-gray-500 text-xs">{item.issuer}</p>
                                            </div>
                                        </div>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
