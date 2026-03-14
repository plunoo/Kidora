import { Product, Testimonial } from './types';

export const CONTACT_INFO = {
  phone1: "0244 040 036",
  phone2: "0244 718 647",
  whatsapp: "233244040036",
  location: "Circle Mall, Block A, Shop 26, Accra, Ghana",
  hours: "Monday - Saturday: 8AM - 7PM, Sunday: Closed",
  socials: {
    instagram: "@KIDORAPHONESACCESSORIES",
    facebook: "@KIDORAPHONESACCESSORIES",
    tiktok: "@KIDORAPHONESACCESSORIES",
  }
};

export const PRODUCTS: Product[] = [
  { id: '1', model: 'iPhone XR', storage: '64GB', price: 1900, deposit: 760, weekly: 142, monthly: 570, category: 'Budget' },
  { id: '2', model: 'iPhone XR', storage: '128GB', price: 2150, deposit: 860, weekly: 161, monthly: 645, category: 'Budget' },
  { id: '3', model: 'iPhone XR', storage: '256GB', price: 2300, deposit: 920, weekly: 172, monthly: 690, category: 'Budget' },
  { id: '4', model: 'iPhone 11', storage: '64GB', price: 2450, deposit: 980, weekly: 183, monthly: 735, category: 'Budget' },
  { id: '5', model: 'iPhone 11', storage: '128GB', price: 2600, deposit: 1040, weekly: 195, monthly: 780, category: 'Budget' },
  { id: '6', model: 'iPhone 11 Pro', storage: '64GB', price: 3150, deposit: 1260, weekly: 236, monthly: 945, category: 'Mid-Range' },
  { id: '7', model: 'iPhone 11 Pro', storage: '256GB', price: 3450, deposit: 1380, weekly: 258, monthly: 1035, category: 'Mid-Range' },
  { id: '8', model: 'iPhone 11 Pro Max', storage: '64GB', price: 3500, deposit: 1400, weekly: 262, monthly: 1050, category: 'Mid-Range' },
  { id: '9', model: 'iPhone 11 Pro Max', storage: '256GB', price: 3750, deposit: 1500, weekly: 281, monthly: 1125, category: 'Mid-Range' },
  { id: '10', model: 'iPhone 12', storage: '64GB', price: 3000, deposit: 1200, weekly: 225, monthly: 900, category: 'Mid-Range' },
  { id: '11', model: 'iPhone 12', storage: '128GB', price: 3400, deposit: 1360, weekly: 255, monthly: 1020, category: 'Mid-Range' },
  { id: '12', model: 'iPhone 12 Pro', storage: '128GB', price: 3850, deposit: 1540, weekly: 288, monthly: 1155, category: 'Mid-Range' },
  { id: '13', model: 'iPhone 12 Pro', storage: '256GB', price: 4050, deposit: 1620, weekly: 303, monthly: 1215, category: 'Mid-Range' },
  { id: '14', model: 'iPhone 12 Pro Max', storage: '128GB', price: 4700, deposit: 1880, weekly: 352, monthly: 1410, category: 'Mid-Range' },
  { id: '15', model: 'iPhone 12 Pro Max', storage: '256GB', price: 5000, deposit: 2000, weekly: 375, monthly: 1500, category: 'Mid-Range' },
  { id: '16', model: 'iPhone 12 Pro Max', storage: '512GB', price: 5200, deposit: 2080, weekly: 390, monthly: 1560, category: 'Mid-Range' },
  { id: '17', model: 'iPhone 13', storage: '128GB', price: 4150, deposit: 1660, weekly: 311, monthly: 1245, category: 'Mid-Range' },
  { id: '18', model: 'iPhone 13', storage: '256GB', price: 4550, deposit: 1820, weekly: 341, monthly: 1365, category: 'Mid-Range' },
  { id: '19', model: 'iPhone 13 Pro', storage: '128GB', price: 5600, deposit: 2240, weekly: 420, monthly: 1680, category: 'Mid-Range' },
  { id: '20', model: 'iPhone 13 Pro', storage: '256GB', price: 5900, deposit: 2360, weekly: 442, monthly: 1770, category: 'Mid-Range' },
  { id: '21', model: 'iPhone 13 Pro Max', storage: '128GB', price: 6600, deposit: 2640, weekly: 495, monthly: 1980, category: 'Flagship' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Ama, Accra', text: "I got my iPhone 14 from Kidora on installment. The process was so easy — just my Ghana Card and 40% deposit. I'm paying monthly and it's very affordable!", rating: 5 },
  { id: '2', name: 'Kwame, Tema', text: "Best phone shop in Circle Mall. Original phones, fair prices, and the staff are very friendly. I've bought 3 phones from them already.", rating: 5 },
  { id: '3', name: 'Abena, Kumasi', text: "I was skeptical about the installment plan but Kidora made it stress-free. No hidden charges. I recommend them to everyone!", rating: 5 },
  { id: '4', name: 'Kofi, East Legon', text: "My whole family buys from Kidora. The prices are the best in Accra and you can trust that every phone is original and sealed.", rating: 5 },
];
