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
  mapEmbed:
    "https://www.google.com/maps/place/28%C2%B026'51.5%22N+77%C2%B001'14.0%22E/@28.4472723,77.0130275,15.49z/data=!4m4!3m3!8m2!3d28.4476261!4d77.020546?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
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