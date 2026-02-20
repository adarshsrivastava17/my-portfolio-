import {
    FaReact, FaPython, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaDatabase,
} from 'react-icons/fa';
import {
    SiDjango, SiTensorflow, SiScikitlearn, SiPandas, SiNumpy,
    SiTableau, SiJupyter, SiSelenium, SiTailwindcss,
} from 'react-icons/si';
import { TbBrain, TbChartBar, TbTestPipe, TbRobot, TbPrompt } from 'react-icons/tb';
import { BsBarChartLine } from 'react-icons/bs';
import { MdAutoGraph } from 'react-icons/md';

const skills = [
    {
        category: 'Frontend Development',
        icon: FaReact,
        color: '#00d4ff',
        items: [
            { name: 'HTML5', icon: FaHtml5, level: 90 },
            { name: 'CSS3', icon: FaCss3Alt, level: 85 },
            { name: 'JavaScript', icon: FaJs, level: 85 },
            { name: 'React.js', icon: FaReact, level: 80 },
            { name: 'Tailwind CSS', icon: SiTailwindcss, level: 80 },
        ],
    },
    {
        category: 'Backend & Software Dev',
        icon: SiDjango,
        color: '#34d399',
        items: [
            { name: 'Python', icon: FaPython, level: 90 },
            { name: 'Django', icon: SiDjango, level: 75 },
            { name: 'Git & GitHub', icon: FaGitAlt, level: 80 },
            { name: 'Databases', icon: FaDatabase, level: 70 },
        ],
    },
    {
        category: 'AI & Machine Learning',
        icon: TbBrain,
        color: '#7c3aed',
        items: [
            { name: 'Machine Learning', icon: TbBrain, level: 85 },
            { name: 'Deep Learning', icon: SiTensorflow, level: 75 },
            { name: 'TensorFlow', icon: SiTensorflow, level: 75 },
            { name: 'Scikit-learn', icon: SiScikitlearn, level: 80 },
            { name: 'NLP', icon: TbRobot, level: 70 },
            { name: 'Prompt Engineering', icon: TbRobot, level: 80 },
            { name: 'AI Automation', icon: MdAutoGraph, level: 75 },
        ],
    },
    {
        category: 'Data Science & Analytics',
        icon: TbChartBar,
        color: '#f472b6',
        items: [
            { name: 'Pandas', icon: SiPandas, level: 85 },
            { name: 'NumPy', icon: SiNumpy, level: 85 },
            { name: 'Matplotlib', icon: TbChartBar, level: 80 },
            { name: 'Seaborn', icon: BsBarChartLine, level: 78 },
            { name: 'Data Visualization', icon: SiTableau, level: 80 },
            { name: 'Jupyter', icon: SiJupyter, level: 85 },
        ],
    },
    {
        category: 'Testing & QA',
        icon: TbTestPipe,
        color: '#22d3ee',
        items: [
            { name: 'Manual Testing', icon: TbTestPipe, level: 75 },
            { name: 'Automation Testing', icon: SiSelenium, level: 70 },
        ],
    },
];

export default skills;
