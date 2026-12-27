import {
  Award,
  BadgeCheck,
  Building2,
  Droplets,
  Handshake,
  HardHat,
  HeartHandshake,
  Home,
  Layers,
  PaintRoller,
  Ruler,
  ShieldCheck,
  Sprout,
  Wrench,
} from 'lucide-react'

export const COMPANY = {
  name: 'BEKHO CIVIL WORKS',
  tagline: 'Building your vision. Creating your future.',
  location: 'Chinyonga, Blantyre, Malawi',
  phones: [
    { display: '0888541267', tel: '0888541267', whatsapp: '265888541267' },
    { display: '099934619', tel: '099934619', whatsapp: '26599934619' },
  ],
  mapsEmbed: 'https://www.google.com/maps?q=Chinyonga%2C%20Blantyre%2C%20Malawi&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Chinyonga%2C+Blantyre%2C+Malawi',
  whatsappMessage:
    'Hello BEKHO CIVIL WORKS, I would like to enquire about your construction services.',
}

export const whatsappLink = (number, message = COMPANY.whatsappMessage) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
]

export const HERO_HIGHLIGHTS = [
  { label: 'Quality Construction', icon: HardHat },
  { label: 'Professional Workmanship', icon: BadgeCheck },
  { label: 'Reliable Building Solutions', icon: ShieldCheck },
]

export const SERVICES = [
  {
    title: 'Residential Building Construction',
    description: 'Construction of modern houses, homes and residential properties.',
    image: '/images/service-residential.jpg',
    icon: Home,
  },
  {
    title: 'Commercial Building Construction',
    description: 'Construction of offices, shops and commercial buildings.',
    image: '/images/service-commercial.jpg',
    icon: Building2,
  },
  {
    title: 'Building Renovations',
    description: 'Improving, repairing and modernising existing buildings.',
    image: '/images/service-renovation.jpg',
    icon: Wrench,
  },
  {
    title: 'General Building Works',
    description: 'Professional building and construction services.',
    image: '/images/service-general.jpg',
    icon: HardHat,
  },
  {
    title: 'Concrete and Structural Works',
    description: 'Building foundations, concrete structures and related construction works.',
    image: '/images/service-concrete.jpg',
    icon: Layers,
  },
  {
    title: 'Finishing Works',
    description: 'Professional building finishing and detailing.',
    image: '/images/service-finishing.jpg',
    icon: PaintRoller,
  },
  {
    title: 'Irrigation Systems Installation',
    description:
      'Design and installation of irrigation systems for gardens, farms and landscaped areas.',
    image: '/images/service-irrigation.jpg',
    icon: Sprout,
  },
  {
    title: 'Water Installation',
    description:
      'Installation of water supply pipes, tanks, pumps and plumbing fittings.',
    image: '/images/service-water.jpg',
    icon: Droplets,
  },
]

export const SERVICE_OPTIONS = [...SERVICES.map((service) => service.title), 'Other / Not sure']

export const WHY_CHOOSE_US = [
  {
    title: 'Quality Workmanship',
    description: 'We focus on delivering quality construction results.',
    icon: Award,
  },
  {
    title: 'Reliability',
    description: 'We value commitments and professional service.',
    icon: Handshake,
  },
  {
    title: 'Attention to Detail',
    description: 'Every construction detail matters.',
    icon: Ruler,
  },
  {
    title: 'Customer Satisfaction',
    description: "We prioritise our clients' construction needs.",
    icon: HeartHandshake,
  },
]

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'construction', label: 'Construction' },
  { id: 'finishing', label: 'Finishing' },
]

export const PROJECTS = [
  {
    id: 1,
    title: 'Modern Family Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    image: '/images/project-1.jpg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 5,
    title: 'Contemporary Timber Home',
    category: 'residential',
    categoryLabel: 'Residential',
    image: '/images/project-5.jpg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 8,
    title: 'On-Site Construction Works',
    category: 'construction',
    categoryLabel: 'Construction',
    image: '/images/project-8.jpg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 2,
    title: 'Contemporary Pool Villa',
    category: 'residential',
    categoryLabel: 'Residential',
    image: '/images/project-2.jpg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 6,
    title: 'Warm Modern Living Interior',
    category: 'finishing',
    categoryLabel: 'Finishing',
    image: '/images/project-6.jpg',
    aspect: 'aspect-square',
  },
  {
    id: 7,
    title: 'Modern Commercial Building',
    category: 'commercial',
    categoryLabel: 'Commercial',
    image: '/images/project-7.jpg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 3,
    title: 'Glass Commercial Tower',
    category: 'commercial',
    categoryLabel: 'Commercial',
    image: '/images/project-3.jpg',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 4,
    title: 'Multi-Storey Concrete Frame',
    category: 'construction',
    categoryLabel: 'Construction',
    image: '/images/project-4.jpg',
    aspect: 'aspect-[4/5]',
  },
]
