import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import AnimatedSection from '../components/ui/AnimatedSection';
import GlassCard from '../components/ui/GlassCard';
import SectionHeading from '../components/ui/SectionHeading';
import skills from '../data/skills';
import projects from '../data/projects';
import { socialLinks } from '../data/socialLinks';

const roles = [
    'AI & ML Engineer',
    'Full Stack Developer',
    'Data Scientist',
    'Problem Solver',
];

function TypeWriter() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const current = roles[roleIndex];
        const timeout = setTimeout(
            () => {
                if (!deleting) {
                    if (charIndex < current.length) {
                        setCharIndex((c) => c + 1);
                    } else {
                        setTimeout(() => setDeleting(true), 1500);
                    }
                } else {
                    if (charIndex > 0) {
                        setCharIndex((c) => c - 1);
                    } else {
                        setDeleting(false);
                        setRoleIndex((r) => (r + 1) % roles.length);
                    }
                }
            },
            deleting ? 40 : 80
        );
        return () => clearTimeout(timeout);
    }, [charIndex, deleting, roleIndex]);

    return (
        <span className="neon-text">
            {roles[roleIndex].substring(0, charIndex)}
            <span className="animate-pulse">|</span>
        </span>
    );
}

export default function Home() {
    const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
    const topSkills = skills.flatMap((cat) => cat.items).slice(0, 8);

    return (
        <div>
            {/* ===== HERO ===== */}
            <section className="min-h-[90vh] flex items-center section-spacing relative overflow-hidden">
                {/* BG decorations */}
                <div className="absolute top-20 right-10 w-72 h-72 bg-neon-purple/8 rounded-full blur-[100px]" />
                <div className="absolute bottom-20 left-10 w-72 h-72 bg-neon-blue/6 rounded-full blur-[100px]" />

                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left: Text Content */}
                        <div>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <p className="text-neon-blue text-sm md:text-base font-medium mb-4 tracking-wider uppercase">
                                    Welcome to my portfolio
                                </p>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.15 }}
                                className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6"
                            >
                                Hi, I'm{' '}
                                <span className="neon-text">Adarsh Ranjan</span>
                                <br />
                                <span className="text-2xl md:text-3xl lg:text-4xl text-gray-300 font-normal">
                                    <TypeWriter />
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-2xl"
                            >
                                Passionate about building intelligent solutions with Machine Learning,
                                Deep Learning, and modern web technologies. Currently pursuing B.Tech in
                                AI & ML at JBIET, Hyderabad.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.45 }}
                                className="flex flex-wrap gap-4 mb-8"
                            >
                                <Link to="/projects" className="btn-primary gap-2 cursor-pointer">
                                    View Projects <FaArrowRight size={14} />
                                </Link>
                                <Link to="/contact" className="btn-secondary cursor-pointer">
                                    Get In Touch
                                </Link>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                                className="flex gap-3"
                            >
                                <a
                                    href={socialLinks.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 glass rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all duration-300 cursor-pointer"
                                >
                                    <FaGithub size={18} />
                                </a>
                                <a
                                    href={socialLinks.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 glass rounded-lg flex items-center justify-center text-gray-400 hover:text-neon-blue hover:border-neon-blue/30 transition-all duration-300 cursor-pointer"
                                >
                                    <FaLinkedinIn size={18} />
                                </a>
                            </motion.div>
                        </div>

                        {/* Right: 3D Profile Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, x: 50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="flex justify-center lg:justify-end"
                        >
                            <div className="relative">
                                {/* Outer glow ring */}
                                <div className="absolute -inset-4 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-green rounded-full blur-xl opacity-30 animate-pulse" />

                                {/* Image container */}
                                <motion.div
                                    animate={{ y: [0, -12, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                                    className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden"
                                    style={{
                                        boxShadow: '0 0 40px rgba(124, 58, 237, 0.3), 0 0 80px rgba(0, 212, 255, 0.15)',
                                        border: '3px solid rgba(124, 58, 237, 0.4)',
                                    }}
                                >
                                    <img
                                        src="/images/profile-3d.jpg"
                                        alt="Adarsh Ranjan - 3D Avatar"
                                        className="w-full h-full object-cover object-top"
                                    />
                                </motion.div>

                                {/* Floating decoration orbs */}
                                <motion.div
                                    animate={{ y: [0, -8, 0], x: [0, 5, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                    className="absolute -top-2 -right-2 w-8 h-8 bg-neon-purple/40 rounded-full blur-sm"
                                />
                                <motion.div
                                    animate={{ y: [0, 8, 0], x: [0, -5, 0] }}
                                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                                    className="absolute -bottom-2 -left-2 w-6 h-6 bg-neon-blue/40 rounded-full blur-sm"
                                />
                                <motion.div
                                    animate={{ y: [0, -6, 0] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                                    className="absolute top-1/2 -right-6 w-4 h-4 bg-neon-green/40 rounded-full blur-sm"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ===== SKILLS PREVIEW ===== */}
            <section className="section-spacing">
                <div className="container-custom">
                    <SectionHeading
                        title="Tech Stack"
                        subtitle="Tools & technologies I work with every day"
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
                        {topSkills.map((skill, i) => (
                            <AnimatedSection key={skill.name} delay={i * 0.05}>
                                <div className="glass-card p-4 text-center group">
                                    <div className="text-2xl mb-2 text-gray-400 group-hover:text-neon-blue transition-colors duration-300 flex justify-center">
                                        <skill.icon />
                                    </div>
                                    <p className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors duration-300">
                                        {skill.name}
                                    </p>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <Link
                            to="/skills"
                            className="text-neon-blue text-sm font-medium hover:underline inline-flex items-center gap-2 cursor-pointer"
                        >
                            View all skills <FaArrowRight size={12} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ===== FEATURED PROJECTS ===== */}
            <section className="section-spacing">
                <div className="container-custom">
                    <SectionHeading
                        title="Featured Projects"
                        subtitle="Some of my recent work in AI, ML, and software development"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredProjects.map((project, i) => (
                            <AnimatedSection key={project.id} delay={i * 0.1}>
                                <GlassCard className="h-full flex flex-col">
                                    {/* Color bar */}
                                    <div className="h-1 w-full bg-gradient-to-r from-neon-purple to-neon-blue rounded-full mb-5" />
                                    <h3 className="text-lg font-display font-semibold text-white mb-3">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tech.slice(0, 3).map((t) => (
                                            <span
                                                key={t}
                                                className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/5"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-neon-blue text-sm font-medium hover:underline inline-flex items-center gap-2 cursor-pointer"
                                        >
                                            <FaGithub size={14} /> View Code
                                        </a>
                                    )}
                                </GlassCard>
                            </AnimatedSection>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <Link to="/projects" className="btn-primary gap-2 cursor-pointer">
                            All Projects <FaArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ===== CTA ===== */}
            <section className="section-spacing">
                <div className="container-custom">
                    <AnimatedSection>
                        <div className="glass-card p-10 md:p-16 text-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-neon-purple/10 rounded-full blur-[80px]" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-neon-blue/10 rounded-full blur-[80px]" />
                            <div className="relative z-10">
                                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                                    Let's Work Together
                                </h2>
                                <p className="text-gray-400 text-base md:text-lg mb-8 max-w-lg mx-auto">
                                    I'm always open to discussing new projects, creative ideas, or
                                    opportunities to be part of your vision.
                                </p>
                                <div className="flex flex-wrap justify-center gap-4">
                                    <Link to="/contact" className="btn-primary gap-2 cursor-pointer">
                                        Get In Touch <FaArrowRight size={14} />
                                    </Link>
                                    <a
                                        href={socialLinks.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-secondary cursor-pointer"
                                    >
                                        Connect on LinkedIn
                                    </a>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </div>
    );
}
