import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import AnimatedSection from '../components/ui/AnimatedSection';
import skillsData from '../data/skills';

function SkillBar({ name, level, icon: Icon, delay }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    return (
        <div ref={ref} className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg glass flex items-center justify-center text-gray-400 group-hover:text-neon-blue transition-colors duration-300 flex-shrink-0">
                <Icon size={16} />
            </div>
            <div className="flex-grow min-w-0">
                <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm text-gray-300 font-medium truncate">{name}</span>
                    <span className="text-xs text-gray-500 ml-2">{level}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${level}%` } : { width: 0 }}
                        transition={{ duration: 1.2, delay: delay * 0.1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-neon-purple to-neon-blue"
                    />
                </div>
            </div>
        </div>
    );
}

export default function Skills() {
    return (
        <div className="section-spacing">
            <div className="container-custom">
                <SectionHeading
                    title="Skills & Tech Stack"
                    subtitle="Technologies and tools I use to bring ideas to life"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skillsData.map((category, catIdx) => (
                        <AnimatedSection key={category.category} delay={catIdx * 0.1}>
                            <div className="glass-card p-6 h-full">
                                {/* Category header */}
                                <div className="flex items-center gap-3 mb-6">
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                                        style={{ background: `${category.color}15`, border: `1px solid ${category.color}30` }}
                                    >
                                        <category.icon size={20} style={{ color: category.color }} />
                                    </div>
                                    <h3 className="text-lg font-display font-semibold text-white">
                                        {category.category}
                                    </h3>
                                </div>

                                {/* Skill bars */}
                                <div className="space-y-4">
                                    {category.items.map((skill, skillIdx) => (
                                        <SkillBar
                                            key={skill.name}
                                            name={skill.name}
                                            level={skill.level}
                                            icon={skill.icon}
                                            delay={skillIdx}
                                        />
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>

                {/* Languages section */}
                <AnimatedSection className="mt-12" delay={0.3}>
                    <div className="glass-card p-8 text-center">
                        <h3 className="text-xl font-display font-semibold text-white mb-6">
                            Programming Languages
                        </h3>
                        <div className="flex flex-wrap justify-center gap-4">
                            {['Python', 'JavaScript', 'R', 'C', 'HTML', 'CSS', 'SQL'].map((lang, i) => (
                                <motion.span
                                    key={lang}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    whileHover={{ scale: 1.08, y: -2 }}
                                    className="px-5 py-2.5 glass rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:border-neon-purple/30 transition-all duration-300 cursor-default"
                                >
                                    {lang}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
}
