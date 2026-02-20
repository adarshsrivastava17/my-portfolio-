import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaGraduationCap, FaCode, FaBrain } from 'react-icons/fa';
import SectionHeading from '../components/ui/SectionHeading';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlassCard from '../components/ui/GlassCard';

const highlights = [
    { icon: FaGraduationCap, label: 'B.Tech AI & ML', value: 'JBIET, JNTU Hyderabad', color: '#7c3aed' },
    { icon: FaCode, label: 'GPA', value: '8.07 / 10', color: '#00d4ff' },
    { icon: FaBrain, label: 'Specialization', value: 'AI & Machine Learning', color: '#34d399' },
    { icon: FaMapMarkerAlt, label: 'Location', value: 'Bihar, India', color: '#f472b6' },
];

const funFacts = [
    { number: '19+', label: 'Projects Completed' },
    { number: '700+', label: 'Students Served' },
    { number: '250+', label: 'YouTube Subscribers' },
    { number: '8.07', label: 'Current GPA' },
];

export default function About() {
    return (
        <div className="section-spacing">
            <div className="container-custom">
                <SectionHeading
                    title="About Me"
                    subtitle="Get to know the person behind the code"
                />

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-20">
                    {/* Avatar area */}
                    <AnimatedSection className="lg:col-span-2 flex justify-center lg:justify-start">
                        <div className="relative">
                            <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden relative"
                                style={{
                                    boxShadow: '0 0 30px rgba(124, 58, 237, 0.25), 0 0 60px rgba(0, 212, 255, 0.1)',
                                    border: '2px solid rgba(124, 58, 237, 0.3)',
                                }}
                            >
                                <img
                                    src="/images/profile-real.jpg"
                                    alt="Adarsh Ranjan"
                                    className="w-full h-full object-cover object-top"
                                />
                                {/* Gradient overlay at bottom */}
                                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-dark-900/80 to-transparent" />
                                <p className="absolute bottom-3 left-0 right-0 text-center text-white/90 text-sm font-display font-semibold">Adarsh Ranjan</p>
                            </div>
                            {/* Floating decorations */}
                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-neon-purple/20 rounded-xl blur-sm animate-float" />
                            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-neon-blue/20 rounded-lg blur-sm animate-float" style={{ animationDelay: '3s' }} />
                        </div>
                    </AnimatedSection>

                    {/* Bio */}
                    <AnimatedSection className="lg:col-span-3" delay={0.2}>
                        <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
                            Hello! I'm <span className="neon-text">Adarsh Ranjan</span>
                        </h3>
                        <div className="space-y-4 text-gray-400 leading-relaxed">
                            <p>
                                I'm a passionate AI & Machine Learning engineer currently pursuing my
                                B.Tech in Artificial Intelligence & Machine Learning at JBIET (JNTU Hyderabad).
                                With a deep interest in building intelligent systems, I specialize in
                                Machine Learning, Deep Learning, Natural Language Processing, and Data Science.
                            </p>
                            <p>
                                Beyond academics, I actively lead tech communities — serving as the
                                <strong className="text-white"> President of ML Mevaricks</strong> and
                                <strong className="text-white"> Secretary of CodeHub</strong>, where I've
                                organized tech events reaching over 700+ students and built a community
                                of 850+ followers across social platforms.
                            </p>
                            <p>
                                I'm also experienced in full-stack web development with Django and React,
                                software testing (manual & automation), and have been selected for the
                                prestigious <strong className="text-white">T-HUB incubation program</strong> in Hyderabad.
                                I believe in continuous learning and creating technology that makes a
                                real-world impact.
                            </p>
                        </div>
                    </AnimatedSection>
                </div>

                {/* Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
                    {highlights.map((item, i) => (
                        <AnimatedSection key={item.label} delay={i * 0.1}>
                            <GlassCard className="flex items-start gap-4">
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                                >
                                    <item.icon size={20} style={{ color: item.color }} />
                                </div>
                                <div>
                                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{item.label}</p>
                                    <p className="text-white font-semibold text-sm">{item.value}</p>
                                </div>
                            </GlassCard>
                        </AnimatedSection>
                    ))}
                </div>

                {/* Stats */}
                <AnimatedSection>
                    <div className="glass-card p-8 md:p-12">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {funFacts.map((fact, i) => (
                                <motion.div
                                    key={fact.label}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, type: 'spring' }}
                                    className="text-center"
                                >
                                    <p className="text-3xl md:text-4xl font-display font-bold neon-text mb-2">
                                        {fact.number}
                                    </p>
                                    <p className="text-gray-400 text-sm">{fact.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
}
