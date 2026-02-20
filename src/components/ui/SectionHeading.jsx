import { motion } from 'framer-motion';

export default function SectionHeading({ title, subtitle, align = 'center' }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}
        >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                <span className="neon-text">{title}</span>
            </h2>
            {subtitle && (
                <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                    {subtitle}
                </p>
            )}
            <div className={`mt-6 flex ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
                <div className="w-20 h-1 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue" />
            </div>
        </motion.div>
    );
}
