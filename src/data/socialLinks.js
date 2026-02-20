import { FaGithub, FaLinkedinIn, FaEnvelope, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const socialLinks = {
    github: 'https://github.com/adarshsrivastava17',
    linkedin: 'https://www.linkedin.com/in/adarsh-ranjan-603081254',
    email: 'adarshsriva045@gmail.com',
    phone: '+919905898146',
    whatsapp: 'https://wa.me/919905898146',
    youtube: '#',
    twitter: '#',
    location: 'Bihar, India',
};

const socialIcons = [
    { name: 'GitHub', icon: FaGithub, url: socialLinks.github },
    { name: 'LinkedIn', icon: FaLinkedinIn, url: socialLinks.linkedin },
    { name: 'Email', icon: FaEnvelope, url: `mailto:${socialLinks.email}` },
    { name: 'WhatsApp', icon: FaWhatsapp, url: socialLinks.whatsapp },
];

export { socialLinks, socialIcons };
