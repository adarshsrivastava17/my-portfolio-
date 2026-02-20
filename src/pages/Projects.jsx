import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionHeading from '../components/ui/SectionHeading';
import AnimatedSection from '../components/ui/AnimatedSection';
import projectsData from '../data/projects';

const categories = ['All', 'Web', 'Full-Stack', 'ML/AI', 'Data Science'];

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('All');

    const filtered =
        activeFilter === 'All'
            ? projectsData
            : projectsData.filter((p) => p.category === activeFilter);

    return (
        <div className="section-spacing">
            <div className="container-custom">
                <SectionHeading
                    title="My Projects"
                    subtitle="A showcase of my work in AI, Machine Learning, and software development"
                />

                {/* Filter tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {categories.map((cat) => (
                        <motion.button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${activeFilter === cat
                                ? 'bg-gradient-to-r from-neon-purple to-accent-secondary text-white shadow-neon'
                                : 'glass text-gray-400 hover:text-white'
                                }`}
                        >
                            {cat}
                        </motion.button>
                    ))}
                </div>

                {/* Projects grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3, delay: i * 0.05 }}
                            >
                                <div className="glass-card p-6 h-full flex flex-col group">
                                    {/* Header with color gradient */}
                                    <div className="h-32 rounded-xl mb-5 relative overflow-hidden bg-gradient-to-br from-dark-700 to-dark-800 flex items-center justify-center">
                                        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/10 to-neon-blue/10 group-hover:from-neon-purple/20 group-hover:to-neon-blue/20 transition-all duration-500" />
                                        <span className="text-4xl font-display font-bold neon-text relative z-10 opacity-30 group-hover:opacity-60 transition-opacity duration-300">
                                            {project.title.split(' ').map(w => w[0]).join('')}
                                        </span>
                                        {/* Category badge */}
                                        <span className="absolute top-3 right-3 text-[10px] px-2.5 py-1 rounded-full bg-white/10 text-gray-300 backdrop-blur-md">
                                            {project.category}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-display font-semibold text-white mb-3 group-hover:neon-text transition-all duration-300">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                                        {project.description}
                                    </p>

                                    {/* Tech tags */}
                                    <div className="flex flex-wrap gap-2 mb-5">
                                        {project.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/5"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Links */}
                                    <div className="flex gap-3 pt-2 border-t border-white/5">
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm text-gray-400 hover:text-neon-blue transition-colors duration-300 cursor-pointer"
                                            >
                                                <FaGithub size={16} />
                                                <span>Source Code</span>
                                            </a>
                                        )}
                                        {project.live && (
                                            <a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm text-gray-400 hover:text-neon-green transition-colors duration-300 cursor-pointer"
                                            >
                                                <FaExternalLinkAlt size={14} />
                                                <span>Live Demo</span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
