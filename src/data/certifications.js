import { FaTrophy, FaAward, FaGraduationCap, FaLightbulb } from 'react-icons/fa';
import { TbBuildingArch } from 'react-icons/tb';

const certifications = [
    {
        title: '2nd Position in College Hackathon',
        issuer: 'College Events',
        icon: FaTrophy,
        color: '#f59e0b',
        description: 'Secured 2nd position in the college hackathon, showcasing innovative problem-solving and coding skills.',
        type: 'achievement',
    },
    {
        title: 'Student at T-HUB (Hyderabad)',
        issuer: 'T-HUB',
        icon: TbBuildingArch,
        color: '#7c3aed',
        description: 'Selected for the T-HUB incubation program in Hyderabad, one of India\'s largest startup incubators.',
        type: 'achievement',
    },
    {
        title: 'Machine Learning & Data Science',
        issuer: 'Udemy',
        icon: FaGraduationCap,
        color: '#00d4ff',
        description: 'Comprehensive course covering ML algorithms, data preprocessing, feature engineering, and model deployment.',
        type: 'certification',
    },
    {
        title: 'Data Analyst Certification',
        issuer: 'Online Platform',
        icon: FaAward,
        color: '#34d399',
        description: 'Professional certification in data analysis, covering statistical methods, data visualization, and reporting.',
        type: 'certification',
    },
    {
        title: 'Prompt Engineering',
        issuer: 'Online Platform',
        icon: FaLightbulb,
        color: '#f472b6',
        description: 'Specialized certification in prompt engineering for AI/LLM applications, covering advanced techniques for effective AI interactions.',
        type: 'certification',
    },
];

export default certifications;
