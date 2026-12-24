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
    { id: 'inv-1', name: 'Luminous Zelio+ 1100', model: 'Zelio+ 1100', capacity: '900VA / 12V', type: 'inverter', price: 'Get Latest Price', warranty: '2 Years', specs: ['900VA Capacity', '12V Battery', 'Pure Sine Wave', 'LCD Display', 'USB Charging'], image: 'https://www.luminousindia.com/media/catalog/product/z/e/zelio_1100_1.png', description: 'Pure sine wave home UPS with intelligent battery management.' },
    { id: 'inv-2', name: 'Luminous Zelio+ 1700', model: 'Zelio+ 1700', capacity: '1500VA / 24V', type: 'inverter', price: 'Get Latest Price', warranty: '2 Years', specs: ['1500VA Capacity', '24V Battery', 'Pure Sine Wave', 'LCD Display', 'Overload Protection'], image: 'https://www.luminousindia.com/media/catalog/product/z/e/zelio_1700_1.png', description: 'High capacity pure sine wave inverter for heavy loads.' },
    { id: 'inv-3', name: 'Luminous Cruze+ 2KVA', model: 'Cruze+ 2KVA', capacity: '2000VA / 24V', type: 'inverter', price: 'Get Latest Price', warranty: '2 Years', specs: ['2000VA Capacity', '24V Battery', 'Pure Sine Wave', 'Bypass Switch', 'MCB Protection'], image: 'https://www.luminousindia.com/media/catalog/product/c/r/cruze_2kva_1.png', description: 'Premium inverter for offices and commercial use.' },
  ],
  batteries: [
    { id: 'bat-1', name: 'Luminous Red Charge RC 18000', model: 'RC 18000', capacity: '150Ah / 12V', type: 'battery', price: 'Get Latest Price', warranty: '36+18 Months', specs: ['150Ah Capacity', 'Tubular Plate', 'Low Maintenance', 'High Backup', 'Fast Charging'], image: 'https://www.luminousindia.com/media/catalog/product/r/c/rc18000_1.png', description: 'Tall tubular battery with superior backup and long life.' },
    { id: 'bat-2', name: 'Luminous Red Charge RC 25000', model: 'RC 25000', capacity: '200Ah / 12V', type: 'battery', price: 'Get Latest Price', warranty: '36+18 Months', specs: ['200Ah Capacity', 'Tubular Plate', 'Low Maintenance', 'Extra Backup', 'Corrosion Resistant'], image: 'https://www.luminousindia.com/media/catalog/product/r/c/rc25000_1.png', description: 'High capacity tubular battery for extended power backup.' },
    { id: 'bat-3', name: 'Luminous ILTT 18048', model: 'ILTT 18048', capacity: '150Ah / 12V', type: 'battery', price: 'Get Latest Price', warranty: '48+18 Months', specs: ['150Ah Capacity', 'IT Tubular', 'Premium Alloy', 'Long Life', 'High Efficiency'], image: 'https://www.luminousindia.com/media/catalog/product/i/l/iltt18048_1.png', description: 'IT tubular battery with 48-month warranty for reliable backup.' },
  ],
  solarInverters: [
    { id: 'sol-inv-1', name: 'Luminous NXG+ 1800', model: 'NXG+ 1800', capacity: '1500VA / 24V', type: 'solar-inverter', price: 'Get Latest Price', warranty: '2 Years', specs: ['1500VA', 'MPPT Charge Controller', 'Solar + Grid', 'LCD Display', 'PWM Technology'], image: 'https://www.luminousindia.com/media/catalog/product/n/x/nxg_1800_1.png', description: 'Solar hybrid inverter with MPPT charge controller.' },
    { id: 'sol-inv-2', name: 'Luminous NXG+ 2200', model: 'NXG+ 2200', capacity: '2000VA / 24V', type: 'solar-inverter', price: 'Get Latest Price', warranty: '2 Years', specs: ['2000VA', 'MPPT 50A', 'Solar Priority', 'Grid Backup', 'Remote Monitoring'], image: 'https://www.luminousindia.com/media/catalog/product/n/x/nxg_2200_1.png', description: 'Advanced solar inverter with intelligent energy management.' },
  ],
  solarBatteries: [
    { id: 'sol-bat-1', name: 'Luminous Solar Battery LPTT 12150H', model: 'LPTT 12150H', capacity: '150Ah / 12V', type: 'solar-battery', price: 'Get Latest Price', warranty: '36+18 Months', specs: ['150Ah', 'Solar Optimized', 'Deep Cycle', 'Low Self-Discharge', 'High Charge Acceptance'], image: 'https://www.luminousindia.com/media/catalog/product/l/p/lptt12150h_1.png', description: 'Specially designed tubular battery for solar applications.' },
  ],
  combos: [
    { id: 'combo-1', name: 'Home Starter Pack', inverter: 'Zelio+ 1100', battery: 'RC 18000 150Ah', capacity: '900VA + 150Ah', type: 'combo', price: 'Get Latest Price', warranty: 'Inverter: 2Y | Battery: 36+18M', specs: ['2-3 Fans', '4-6 LED Lights', '1 TV', '4-6 Hours Backup'], image: null, description: 'Perfect for small homes with basic power backup needs.' },
    { id: 'combo-2', name: 'Home Power Pack', inverter: 'Zelio+ 1700', battery: 'RC 25000 200Ah', capacity: '1500VA + 200Ah', type: 'combo', price: 'Get Latest Price', warranty: 'Inverter: 2Y | Battery: 36+18M', specs: ['4-5 Fans', '8-10 LED Lights', '1 TV', '1 Fridge', '6-8 Hours Backup'], image: null, description: 'Ideal for medium homes with extended backup requirements.' },
    { id: 'combo-3', name: 'Office Power Pack', inverter: 'Cruze+ 2KVA', battery: '2x RC 18000 150Ah', capacity: '2000VA + 300Ah', type: 'combo', price: 'Get Latest Price', warranty: 'Inverter: 2Y | Battery: 36+18M', specs: ['Computers & Printers', 'AC Compatible', '8-10 Hours Backup', 'Heavy Load Support'], image: null, description: 'Designed for offices and commercial establishments.' },
    { id: 'combo-4', name: 'Solar Home Pack', inverter: 'NXG+ 1800', battery: 'LPTT 12150H', capacity: '1500VA + 150Ah Solar', type: 'combo', price: 'Get Latest Price', warranty: 'Inverter: 2Y | Battery: 36+18M', specs: ['Solar Powered', '250W Panel Compatible', 'Grid Backup', 'Zero Electricity Bill'], image: null, description: 'Complete solar solution for eco-conscious homes.' },
  ],
  solarPanels: [
    { id: 'panel-1', name: 'Luminous Solar Panel 100W', model: 'LU100W', capacity: '100 Watts', type: 'solar-panel', price: 'Get Latest Price', warranty: '25 Years Performance', specs: ['100W Peak Power', 'Polycrystalline', '18% Efficiency', 'Anti-Reflective Glass', 'IP67 Rated'], image: 'https://www.luminousindia.com/media/catalog/product/s/o/solar_panel_100w.png', description: 'High efficiency polycrystalline solar panel for residential use.' },
    { id: 'panel-2', name: 'Luminous Solar Panel 330W', model: 'LU330W', capacity: '330 Watts', type: 'solar-panel', price: 'Get Latest Price', warranty: '25 Years Performance', specs: ['330W Peak Power', 'Monocrystalline', '20% Efficiency', 'Anti-PID', 'Heavy Wind Resistant'], image: 'https://www.luminousindia.com/media/catalog/product/s/o/solar_panel_330w.png', description: 'Premium monocrystalline panel for maximum energy generation.' },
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
  { id: 'inverters', label: 'Luminous Inverters', description: 'Pure sine wave & square wave inverters for home and office', icon: 'Zap', color: 'from-blue-600 to-blue-800', path: '/products/inverters' },
  { id: 'batteries', label: 'Luminous Batteries', description: 'Tubular & flat plate batteries with long backup life', icon: 'Battery', color: 'from-green-600 to-green-800', path: '/products/batteries' },
  { id: 'solar-inverters', label: 'Solar Inverters', description: 'MPPT solar hybrid inverters for clean energy', icon: 'Sun', color: 'from-yellow-500 to-orange-600', path: '/products/solar-inverters' },
  { id: 'solar-batteries', label: 'Solar Batteries', description: 'Deep cycle batteries optimized for solar systems', icon: 'BatteryCharging', color: 'from-teal-500 to-green-700', path: '/products/solar-batteries' },
  { id: 'combos', label: 'Inverter Battery Combos', description: 'Ready-to-use combo packages for instant power backup', icon: 'Package', color: 'from-purple-600 to-blue-700', path: '/products/combos' },
  { id: 'solar-panels', label: 'Solar Panels', description: 'High efficiency mono & polycrystalline solar panels', icon: 'Grid', color: 'from-orange-500 to-yellow-600', path: '/products/solar-panels' },
];
