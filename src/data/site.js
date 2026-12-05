// CENTRAL CONFIGURATION — update all company details here.
export const site = {
  name: 'ANIVANI INFRA PVT. LTD',
  shortName: 'ANIVANI',
  tagline: 'Building Tomorrow. Engineering Excellence.',
  description:
    'We transform ambitious ideas into extraordinary structures through precision, innovation and uncompromising quality.',
  founded: 2004,
  phone: '+91 98765 43210', // Update your number here
  phoneHref: '+919876543210',
  whatsappNumber: '919876543210', // country code + number, no symbols
  whatsappMessage:
    'Hello, I am interested in your construction services.',
  email: 'hello@anivaniinfra.example', // Update your email here
  address: 'Plot 42, Architectural District, Bandra Kurla Complex, Mumbai 400051, India',
  hours: 'Mon – Sat: 9:00 AM – 7:00 PM',
  socials: {
    linkedin: 'https://linkedin.com',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
  },
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.040!2d72.865!3d19.065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzU0LjAiTiA3MsKwNTEnNTQuMCJF!5e0!3m2!1sen!2sin!4v1700000000000',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Process', to: '/process' },
  { label: 'Contact', to: '/contact' },
];

export const getWhatsAppLink = () =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    site.whatsappMessage
  )}`;