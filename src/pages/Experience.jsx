import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import SectionHeading from '../components/ui/SectionHeading';
import AnimatedSection from '../components/ui/AnimatedSection';
import experienceData from '../data/experience';

function TimelineItem({ item, index }) {
    const isEducation = item.type === 'education';
    const Icon = isEducation ? FaGraduationCap : FaBriefcase;
    const color = isEducation ? '#00d4ff' : '#7c3aed';

    return (
        <AnimatedSection delay={index * 0.15}>
            <div className="relative pl-14 pb-12 last:pb-0">
                {/* Timeline line */}
                <div className="absolute left-[19px] top-10 bottom-0 w-[2px] bg-gradient-to-b from-white/10 to-transparent" />

                {/* Timeline dot */}
                <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="absolute left-0 top-0 w-10 h-10 rounded-xl flex items-center justify-center z-10"
                    style={{ background: `${color}15`, border: `1px solid ${color}40` }}
                >
                    <Icon size={16} style={{ color }} />
                </motion.div>

                {/* Content card */}
                <div className="glass-card p-6">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span
                            className="text-[11px] px-3 py-1 rounded-full font-medium"
                            style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
                        >
                            {isEducation ? 'Education' : 'Experience'}
                        </span>
                        <span className="text-gray-500 text-sm">{item.period}</span>
                    </div>

                    <h3 className="text-lg font-display font-semibold text-white mb-1">
                        {item.title}
                    </h3>
                    <p className="text-neon-blue text-sm mb-3">{item.organization}</p>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                        {item.description}
                    </p>

                    {item.highlights && (
                        <div className="flex flex-wrap gap-2">
                            {item.highlights.map((highlight) => (
                                <span
                                    key={highlight}
                                    className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/5"
                                >
                                    {highlight}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AnimatedSection>
    );
}

export default function Experience() {
    const education = experienceData.filter((e) => e.type === 'education');
    const work = experienceData.filter((e) => e.type === 'experience');

    return (
        <div className="section-spacing">
            <div className="container-custom">
                <SectionHeading
                    title="Experience & Education"
                    subtitle="My journey in tech — from learning to leading"
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Work experience */}
                    <div>
                        <h3 className="text-xl font-display font-semibold text-white mb-8 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-neon-purple/15 border border-neon-purple/30 flex items-center justify-center">
                                <FaBriefcase size={14} className="text-neon-purple" />
                            </span>
                            Experience
                        </h3>
                        {work.map((item, i) => (
                            <TimelineItem key={i} item={item} index={i} />
                        ))}
                    </div>

                    {/* Education */}
                    <div>
                        <h3 className="text-xl font-display font-semibold text-white mb-8 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-neon-blue/15 border border-neon-blue/30 flex items-center justify-center">
                                <FaGraduationCap size={14} className="text-neon-blue" />
                            </span>
                            Education
                        </h3>
                        {education.map((item, i) => (
                            <TimelineItem key={i} item={item} index={i} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
