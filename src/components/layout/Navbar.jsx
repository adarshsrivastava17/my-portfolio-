import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'glass-strong shadow-lg shadow-black/20'
                : 'bg-transparent'
                }`}
        >
            <div className="container-custom flex items-center justify-between h-16 md:h-20 px-4 md:px-8">
                {/* Logo */}
                <Link to="/home" className="relative z-50 group">
                    <motion.div
                        className="flex items-center gap-0.5"
                        whileHover={{ scale: 1.05 }}
                    >
                        <span className="text-lg md:text-xl font-mono font-bold text-neon-purple/70 group-hover:text-neon-purple transition-colors duration-300">&lt;</span>
                        <span className="text-xl md:text-2xl font-display font-bold bg-gradient-to-r from-neon-purple via-neon-blue to-neon-green bg-clip-text text-transparent">
                            Adarsh
                        </span>
                        <span className="text-xl md:text-2xl font-display font-light text-white/60 group-hover:text-white/90 transition-colors duration-300">
                            .dev
                        </span>
                        <span className="text-lg md:text-xl font-mono font-bold text-neon-blue/70 group-hover:text-neon-blue transition-colors duration-300">/&gt;</span>
                    </motion.div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 cursor-pointer ${location.pathname === link.path
                                ? 'text-white'
                                : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {location.pathname === link.path && (
                                <motion.div
                                    layoutId="activeNav"
                                    className="absolute inset-0 bg-white/10 rounded-lg border border-white/10"
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{link.name}</span>
                        </Link>
                    ))}
                </div>

                {/* CTA */}
                <Link
                    to="/contact"
                    className="hidden lg:inline-flex btn-primary text-sm px-6 py-2.5 cursor-pointer"
                >
                    Let's Talk
                </Link>

                {/* Hamburger */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden relative z-50 p-2 text-white cursor-pointer"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="fixed inset-0 z-40 lg:hidden"
                    >
                        <div className="absolute inset-0 bg-dark-900/95 backdrop-blur-xl" />
                        <div className="relative flex flex-col items-center justify-center h-full gap-6">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.08 }}
                                >
                                    <Link
                                        to={link.path}
                                        className={`text-2xl font-display font-semibold transition-colors duration-300 cursor-pointer ${location.pathname === link.path
                                            ? 'neon-text'
                                            : 'text-gray-300 hover:text-white'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: navLinks.length * 0.08 }}
                            >
                                <Link to="/contact" className="btn-primary mt-4 cursor-pointer">
                                    Let's Talk
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
