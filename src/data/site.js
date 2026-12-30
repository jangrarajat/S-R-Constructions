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
    twitter : 'https://x.com/anivaniinfra?s=11' , 
    linkedin: 'https://www.linkedin.com/company/anivani-infra',
    facebook: 'https://www.facebook.com/share/1dKPEeoWkA/?mibextid=wwXIfr',
    instagram: 'https://www.instagram.com/anivani_infra?avpt=MXF0Y2liZWpwZDA1cA%3D%3D&utm_source=qr',
  },
mapEmbed: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3508.059388620022!2d77.01797107549399!3d28.447626075765687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDI2JzUxLjUiTiA3N8KwMDEnMTQuMCJF!5e0!3m2!1sen!2sin!4v1798559252519!5m2!1sen!2sin'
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