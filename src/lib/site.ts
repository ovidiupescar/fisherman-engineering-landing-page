export const EMAIL = 'ovidiupescar@fishermanengineering.com';
export const LINKEDIN = 'https://www.linkedin.com/in/ovidiupescar';

export const links = [
    { href: '/', label: 'Home' },
    { href: '/expertise', label: 'Expertise' },
    { href: '/research', label: 'Research & Innovation' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
    { href: '/collaboration', label: 'Collaboration' },
    { href: '/contact', label: 'Contact' },
];

export const mailto = (subject?: string) => (subject ? `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` : `mailto:${EMAIL}`);
