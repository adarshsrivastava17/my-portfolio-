import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', hover = true, ...props }) {
    return (
        <motion.div
            whileHover={hover ? { y: -4 } : undefined}
            className={`glass-card p-6 ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
}
