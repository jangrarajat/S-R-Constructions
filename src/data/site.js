// CENTRAL CONFIGURATION — update all company details here.
export const site = {
  name: 'ANIVANI INFRA PVT. LTD',
  shortName: 'ANIVANI',
  tagline: 'Building Tomorrow. Engineering Excellence.',
  description:
    'We transform ambitious ideas into extraordinary structures through precision, innovation and uncompromising quality.',
  founded: 2004,
  phone: '+919694989154', // Update your number here
  phoneHref: '+919821469858',
  whatsappNumber: '+919694989154', // country code + number, no symbols
  whatsappMessage:
    'Hello, I am interested in your construction services.',
  email: 'info@anivaniinfra.com', // Update your email here
  address: '3rd floor, 427/38, rajiv colony/ hans enclave , gurugram , haryana 122001',
  hours: 'Mon – Sat: 9:00 AM – 7:00 PM',
  socials: {
    linkedin: 'https://linkedin.com',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
  },
  mapEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3511.738614006198!2d76.2012567!3d27.7267168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396d45ae7d6d7ec9%3A0xf832a9f1b2502fb7!2sNaresh%20jat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'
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