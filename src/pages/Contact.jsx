import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaPaperPlane,
    FaGithub, FaLinkedinIn,
} from 'react-icons/fa';
import SectionHeading from '../components/ui/SectionHeading';
import AnimatedSection from '../components/ui/AnimatedSection';
import { socialLinks, socialIcons } from '../data/socialLinks';

const contactCards = [
    {
        icon: FaEnvelope,
        title: 'Email',
        value: socialLinks.email,
        link: `mailto:${socialLinks.email}`,
        color: '#7c3aed',
    },
    {
        icon: FaWhatsapp,
        title: 'WhatsApp',
        value: 'Quick Chat',
        link: socialLinks.whatsapp,
        color: '#25D366',
    },
    {
        icon: FaPhone,
        title: 'Phone',
        value: '+91 99058 98146',
        link: `tel:${socialLinks.phone}`,
        color: '#00d4ff',
    },
    {
        icon: FaMapMarkerAlt,
        title: 'Location',
        value: socialLinks.location,
        link: null,
        color: '#f472b6',
    },
];

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        const errs = {};
        if (!formData.name.trim()) errs.name = 'Name is required';
        if (!formData.email.trim()) errs.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
            errs.email = 'Invalid email address';
        if (!formData.message.trim()) errs.message = 'Message is required';
        return errs;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length === 0) {
            // Build mailto link with form data
            const subject = encodeURIComponent(formData.subject || 'Portfolio Contact');
            const body = encodeURIComponent(
                `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
            );
            window.open(`mailto:${socialLinks.email}?subject=${subject}&body=${body}`);
            setSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setSubmitted(false), 5000);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    return (
        <div className="section-spacing">
            <div className="container-custom">
                <SectionHeading
                    title="Get In Touch"
                    subtitle="Have a project idea or want to collaborate? Let's connect!"
                />

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                    {/* Contact Info */}
                    <div className="lg:col-span-2 space-y-4">
                        {contactCards.map((card, i) => (
                            <AnimatedSection key={card.title} delay={i * 0.1}>
                                <motion.div
                                    whileHover={card.link ? { x: 4 } : undefined}
                                    className="glass-card p-5 group"
                                >
                                    {card.link ? (
                                        <a
                                            href={card.link}
                                            target={card.title === 'WhatsApp' ? '_blank' : undefined}
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-4 cursor-pointer"
                                        >
                                            <div
                                                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                                                style={{ background: `${card.color}15`, border: `1px solid ${card.color}30` }}
                                            >
                                                <card.icon size={20} style={{ color: card.color }} />
                                            </div>
                                            <div>
                                                <p className="text-gray-500 text-xs uppercase tracking-wider">{card.title}</p>
                                                <p className="text-white text-sm font-medium group-hover:neon-text transition-all duration-300">
                                                    {card.value}
                                                </p>
                                            </div>
                                        </a>
                                    ) : (
                                        <div className="flex items-center gap-4">
                                            <div
                                                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                                style={{ background: `${card.color}15`, border: `1px solid ${card.color}30` }}
                                            >
                                                <card.icon size={20} style={{ color: card.color }} />
                                            </div>
                                            <div>
                                                <p className="text-gray-500 text-xs uppercase tracking-wider">{card.title}</p>
                                                <p className="text-white text-sm font-medium">{card.value}</p>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatedSection>
                        ))}

                        {/* Social Links */}
                        <AnimatedSection delay={0.4}>
                            <div className="glass-card p-5">
                                <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Follow Me</p>
                                <div className="flex gap-3">
                                    {socialIcons.map((social) => (
                                        <motion.a
                                            key={social.name}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.1, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="w-10 h-10 glass rounded-lg flex items-center justify-center text-gray-400 hover:text-neon-blue hover:border-neon-blue/30 transition-all duration-300 cursor-pointer"
                                        >
                                            <social.icon size={18} />
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>

                    {/* Contact Form */}
                    <AnimatedSection className="lg:col-span-3" delay={0.2}>
                        <div className="glass-card p-6 md:p-8">
                            <h3 className="text-xl font-display font-semibold text-white mb-6">
                                Send Me a Message
                            </h3>

                            {submitted && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-6 p-4 rounded-xl bg-neon-green/10 border border-neon-green/20 text-neon-green text-sm"
                                >
                                    ✅ Message prepared! Your email client should have opened. Thank you!
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="text-gray-400 text-sm mb-1.5 block">Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm placeholder-gray-600 outline-none transition-all duration-300 focus:border-neon-purple/50 focus:bg-white/8 ${errors.name ? 'border-red-500/50' : 'border-white/10'
                                                }`}
                                            placeholder="Your name"
                                        />
                                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <label className="text-gray-400 text-sm mb-1.5 block">Email *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm placeholder-gray-600 outline-none transition-all duration-300 focus:border-neon-purple/50 focus:bg-white/8 ${errors.email ? 'border-red-500/50' : 'border-white/10'
                                                }`}
                                            placeholder="your@email.com"
                                        />
                                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-gray-400 text-sm mb-1.5 block">Subject</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-gray-600 outline-none transition-all duration-300 focus:border-neon-purple/50 focus:bg-white/8"
                                        placeholder="What's this about?"
                                    />
                                </div>

                                <div>
                                    <label className="text-gray-400 text-sm mb-1.5 block">Message *</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={5}
                                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm placeholder-gray-600 outline-none transition-all duration-300 focus:border-neon-purple/50 focus:bg-white/8 resize-none ${errors.message ? 'border-red-500/50' : 'border-white/10'
                                            }`}
                                        placeholder="Your message..."
                                    />
                                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                                </div>

                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-primary w-full gap-2 cursor-pointer"
                                >
                                    <FaPaperPlane size={14} />
                                    Send Message
                                </motion.button>
                            </form>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </div>
    );
}
