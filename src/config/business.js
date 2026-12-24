import { PRODUCT_IMAGES } from './productImages';

export const BUSINESS = {
  name: 'Luminous Power Solutions',
  tagline: 'Authorized Luminous Dealer & Service Center',
  phone: '+91-XXXXXXXXXX',
  whatsapp: '91XXXXXXXXXX',
  email: 'info@luminouspowersolutions.com',
  address: 'Shop No. XX, [Your Area], [Your City], [State] - XXXXXX',
  mapUrl: 'https://maps.google.com/?q=Your+Business+Location',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d77.0!3d28.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDA!5e0!3m2!1sen!2sin!4v1234567890',
  hours: {
    weekdays: 'Mon – Sat: 9:00 AM – 7:00 PM',
    sunday: 'Sunday: 10:00 AM – 4:00 PM',
  },
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    twitter: 'https://twitter.com/',
  },
  whatsappMessage: 'Hello, I am interested in your inverter, battery and solar products and services. Please provide more details.',
};

export const PRODUCTS = {
  inverters: [
    { id: 'inv-1', name: 'Luminous Zelio+ 1100', model: 'Zelio+ 1100', capacity: '900 VA', type: 'inverter', price: 'Get Latest Price', warranty: '36 Months', specs: ['Pure sine wave technology'], image: PRODUCT_IMAGES.zelio1100, description: 'A Luminous home inverter. Ask us about current availability and suitability for your load.' },
  ],
  batteries: [
    { id: 'bat-1', name: 'Luminous Red Charge RC 18000', model: 'RC 18000', capacity: '150 Ah', type: 'battery', price: 'Get Latest Price', warranty: '36 Months', specs: ['Tall tubular inverter battery'], image: PRODUCT_IMAGES.redCharge18000, description: 'A Luminous tall tubular inverter battery. Ask us about current availability and system matching.' },
  ],
  solarInverters: [
    { id: 'sol-inv-1', name: 'Luminous Solar Inverter NXG 1150e', model: 'NXG 1150e', capacity: '850 VA', type: 'solar-inverter', price: 'Get Latest Price', warranty: '36 Months', specs: ['Pure sine wave technology'], image: PRODUCT_IMAGES.nxg1150e, description: 'A Luminous solar inverter. Ask us about current availability and suitability for your system.' },
  ],
  solarBatteries: [
    { id: 'sol-bat-1', name: 'Luminous Solar Battery LPTT 12150L', model: 'LPTT 12150L', capacity: '150 Ah', type: 'solar-battery', price: 'Get Latest Price', warranty: '60 Months', specs: ['Tall tubular inverter battery'], image: PRODUCT_IMAGES.solarBatteryLptt12150l, description: 'A Luminous solar battery. Ask us about current availability and system matching.' },
  ],
  combos: [
    { id: 'combo-1', name: 'Home Power Backup Combo', capacity: 'Configured to your load', type: 'combo', price: 'Get Latest Price', specs: [], parts: [{ label: 'Luminous inverter', image: PRODUCT_IMAGES.zelio1100 }, { label: 'Luminous battery', image: PRODUCT_IMAGES.redCharge18000 }], description: 'Ask us to size a compatible inverter and battery combination for your home.' },
    { id: 'combo-2', name: 'Office Power Backup Combo', capacity: 'Configured to your load', type: 'combo', price: 'Get Latest Price', specs: [], parts: [{ label: 'Luminous inverter', image: PRODUCT_IMAGES.zelio1100 }, { label: 'Luminous battery', image: PRODUCT_IMAGES.redCharge18000 }], description: 'Ask us to size a compatible power backup combination for your office.' },
    { id: 'combo-3', name: 'Shop Power Backup Combo', capacity: 'Configured to your load', type: 'combo', price: 'Get Latest Price', specs: [], parts: [{ label: 'Luminous inverter', image: PRODUCT_IMAGES.zelio1100 }, { label: 'Luminous battery', image: PRODUCT_IMAGES.redCharge18000 }], description: 'Ask us to size a compatible power backup combination for your shop.' },
    { id: 'combo-4', name: 'Solar Power Backup Combo', capacity: 'Configured to your system', type: 'combo', price: 'Get Latest Price', specs: [], parts: [{ label: 'Luminous solar inverter', image: PRODUCT_IMAGES.nxg1150e }, { label: 'Luminous solar battery', image: PRODUCT_IMAGES.solarBatteryLptt12150l }], description: 'Ask us to size a compatible solar backup system for your site.' },
  ],
  solarPanels: [
    { id: 'panel-1', name: 'Luminous Solar Panel LUM 615TG132 BI-GL', model: 'LUM 615TG132 BI-GL (Non-DCR)', capacity: '615 W', type: 'solar-panel', price: 'Get Latest Price', warranty: '12 Years product warranty', specs: ['TOPCon bifacial panel'], image: PRODUCT_IMAGES.solarPanel615, description: 'A Luminous 615 W solar panel. Ask us about current availability and system design.' },
  ],
};

export const SERVICES = [
  { id: 'svc-1', title: 'Inverter Sales', icon: 'Zap', description: 'Wide range of Luminous inverters for home, office and commercial use.' },
  { id: 'svc-2', title: 'Battery Sales', icon: 'Battery', description: 'Genuine Luminous tubular and flat plate batteries with warranty.' },
  { id: 'svc-3', title: 'Inverter Installation', icon: 'Settings', description: 'Professional inverter installation by certified technicians.' },
  { id: 'svc-4', title: 'Battery Replacement', icon: 'RefreshCw', description: 'Quick and safe battery replacement with old battery buyback.' },
  { id: 'svc-5', title: 'Inverter Repair', icon: 'Wrench', description: 'Expert repair and maintenance for all Luminous inverter models.' },
  { id: 'svc-6', title: 'Solar Installation', icon: 'Sun', description: 'Complete solar system installation including panels, inverter and battery.' },
  { id: 'svc-7', title: 'Solar Maintenance', icon: 'Shield', description: 'Regular cleaning, inspection and maintenance of solar systems.' },
  { id: 'svc-8', title: 'Doorstep Service', icon: 'Home', description: 'Convenient doorstep service for repairs and maintenance.' },
];

export const CATEGORIES = [
  { id: 'inverters', label: 'Luminous Inverters', description: 'Explore home and business power backup inverters.', image: PRODUCT_IMAGES.zelio1100, icon: 'Zap', color: 'from-blue-600 to-blue-800', path: '/products/inverters' },
  { id: 'batteries', label: 'Luminous Batteries', description: 'Browse Luminous inverter batteries for backup systems.', image: PRODUCT_IMAGES.redCharge18000, icon: 'Battery', color: 'from-green-600 to-green-800', path: '/products/batteries' },
  { id: 'solar-inverters', label: 'Solar Inverters', description: 'Explore Luminous solar inverter options.', image: PRODUCT_IMAGES.nxg1150e, icon: 'Sun', color: 'from-yellow-500 to-orange-600', path: '/products/solar-inverters' },
  { id: 'solar-batteries', label: 'Solar Batteries', description: 'Browse batteries for solar energy systems.', image: PRODUCT_IMAGES.solarBatteryLptt12150l, icon: 'BatteryCharging', color: 'from-teal-500 to-green-700', path: '/products/solar-batteries' },
  { id: 'combos', label: 'Inverter Battery Combos', description: 'Ask for a compatible inverter and battery pairing sized to your needs.', image: PRODUCT_IMAGES.zelio1100, icon: 'Package', color: 'from-purple-600 to-blue-700', path: '/products/combos' },
  { id: 'solar-panels', label: 'Solar Panels', description: 'Explore Luminous solar panels and ask about system design.', image: PRODUCT_IMAGES.solarPanel615, icon: 'Grid', color: 'from-orange-500 to-yellow-600', path: '/products/solar-panels' },
];
