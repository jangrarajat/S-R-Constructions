// CENTRAL CONFIGURATION — update all company details here.
export const site = {
  // Yahan naam ko Title Case me update kiya gaya hai
  name: 'Anivani Infra Pvt. Ltd', 
  shortName: 'ANIVANI',
  tagline: 'Building Tomorrow. Engineering Excellence.',
  description:
    'We transform ambitious ideas into extraordinary structures through precision, innovation and uncompromising quality.',
  founded: 2004,
  phone: '+919694989154',
  phoneHref: '+919821469858',
  whatsappNumber: '+919694989154',
  whatsappMessage:
    'Hello, I am interested in your construction services.',
  email: 'info@anivaniinfra.com',
  address: '3rd floor, 427/38, rajiv colony/ hans enclave , gurugram , haryana 122001',
  hours: 'Mon – Sat: 9:00 AM – 7:00 PM',
  socials: {
    linkedin: 'https://www.linkedin.com/company/anivani-infra',
    facebook: 'https://www.facebook.com/share/1dKPEeoWkA/?mibextid=wwXIfr',
    instagram: 'https://instagram.com',
  },
mapEmbed: 'https://maps.google.com/maps?output=embed&q=28.4476261,77.020546&z=16'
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