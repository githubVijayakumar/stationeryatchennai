import { Injectable } from '@angular/core';
import { Product, Client, Testimonial, WhyCard, Stat } from '../models/data.model';

@Injectable({ providedIn: 'root' })
export class DataService {

  readonly stats: Stat[] = [
    { num: '500+',     label: 'Happy Clients' },
    { num: '10+',      label: 'Years in Business' },
    { num: '3',        label: 'Product Categories' },
    { num: 'Pan India', label: 'Delivery Available' }
  ];

  readonly products: Product[] = [
    {
      id: 'stationery',
      emoji: '✒️',
      thumbClass: 'thumb--blue',
      tagClass: 'tag--navy',
      tag: 'Stationery',
      title: 'Office & School Stationery',
      desc: 'Complete range of notebooks, pens, files, staplers, markers, envelopes, and more — ideal for bulk orders from schools, offices, and retailers across India.',
      features: ['Notebooks', 'Pens & Pencils', 'Files & Folders', 'Art Supplies', 'Markers', 'Bulk Pricing']
    },
    {
      id: 'bottles',
      emoji: '💧',
      thumbClass: 'thumb--teal',
      tagClass: 'tag--teal',
      tag: 'Water Bottles',
      title: 'Wholesale Water Bottles',
      desc: 'Durable stainless steel and BPA-free plastic water bottles in various sizes. Custom branding available for corporate and promotional orders.',
      features: ['Stainless Steel', 'BPA-Free Plastic', 'Leak-Proof', 'Custom Branding', '500ml – 2L', 'Insulated']
    },
    {
      id: 'jewellery',
      emoji: '💎',
      thumbClass: 'thumb--gold',
      tagClass: 'tag--gold',
      tag: 'Jewellery Sets',
      title: 'Jewellery Sets',
      desc: 'Beautifully crafted jewellery sets including necklaces, earrings, bangles, and combo sets — perfect for resellers, boutiques, and gift shops.',
      features: ['Necklace Sets', 'Earrings', 'Bangles', 'Combo Sets', 'Gift Ready', 'Trendy Designs']
    }
  ];

  readonly clients: Client[] = [
    { emoji: '🏫', name: 'Saraswathi Vidyalaya',  type: 'School',             location: 'Vellore' },
    { emoji: '🏪', name: 'Rajan General Stores',   type: 'Retail Shop',        location: 'Rānipet' },
    { emoji: '🏢', name: 'TechPark Solutions',      type: 'Corporate Office',   location: 'Chennai' },
    { emoji: '💍', name: "Meena's Boutique",        type: 'Fashion Boutique',   location: 'Kanchipuram' },
    { emoji: '🎁', name: 'Gift World',              type: 'Gift Shop',          location: 'Vellore' },
    { emoji: '📚', name: 'Bright Future Academy',   type: 'School',             location: 'Arakkonam' },
    { emoji: '🛒', name: 'Lakshmi Traders',         type: 'Wholesale Reseller', location: 'Tirupati' },
    { emoji: '🏨', name: 'Grand Stay Hotels',       type: 'Hospitality',        location: 'Chennai' },
    { emoji: '🎀', name: 'Priya Collections',       type: 'Jewellery Reseller', location: 'Salem' },
    { emoji: '🏭', name: 'Suresh Industries',       type: 'Manufacturing',      location: 'Ambur' }
  ];

  readonly testimonials: Testimonial[] = [
    {
      category: 'Stationery', catClass: 'cat--navy',
      text: 'Sri Traders has been our go-to supplier for all stationery needs for the past 5 years. The quality is consistent and delivery is always on time before the new academic year.',
      stars: 5, initials: 'MR', avatarClass: 'av--navy',
      name: 'Mr. Mohan Raj', role: 'Principal · Saraswathi Vidyalaya, Vellore'
    },
    {
      category: 'Water Bottles', catClass: 'cat--teal',
      text: 'We ordered 500 branded water bottles for our annual event. The quality was excellent and the custom printing was exactly as we requested. Will definitely reorder!',
      stars: 5, initials: 'SK', avatarClass: 'av--teal',
      name: 'Santhosh Kumar', role: 'HR Manager · TechPark Solutions, Chennai'
    },
    {
      category: 'Jewellery', catClass: 'cat--gold',
      text: 'The jewellery sets from Sri Traders are absolutely stunning. My customers love them and the wholesale pricing helps me maintain great margins. Best supplier in Tamil Nadu!',
      stars: 5, initials: 'PM', avatarClass: 'av--gold',
      name: 'Priya Meenakshi', role: 'Owner · Priya Collections, Salem'
    },
    {
      category: 'Stationery', catClass: 'cat--navy',
      text: "Competitive prices and huge variety. I source all my shop's stationery from Sri Traders. Their team is very responsive and always ready to help with bulk orders.",
      stars: 5, initials: 'RK', avatarClass: 'av--ruby',
      name: 'Rajan Kannan', role: 'Owner · Rajan General Stores, Rānipet'
    },
    {
      category: 'Jewellery', catClass: 'cat--gold',
      text: 'I was hesitant to try a new wholesale supplier but Sri Traders won me over with their first delivery. The jewellery sets are beautifully packaged and gift-ready.',
      stars: 5, initials: 'AL', avatarClass: 'av--purple',
      name: 'Anitha Lakshmi', role: 'Owner · Gift World, Vellore'
    },
    {
      category: 'Water Bottles', catClass: 'cat--teal',
      text: 'We supply water bottles to our hotel rooms and Sri Traders gives us the best bulk rate in the region. Reliable, professional, and always good quality.',
      stars: 5, initials: 'VP', avatarClass: 'av--green',
      name: 'Vijay Prakash', role: 'Procurement · Grand Stay Hotels, Chennai'
    }
  ];

  readonly whyUs: WhyCard[] = [
    { icon: '🏆', title: 'Quality Assured',        desc: 'Every product is quality-checked before dispatch. We work only with trusted manufacturers.' },
    { icon: '💰', title: 'Best Wholesale Pricing',  desc: 'Get the best rates in the market. Bulk pricing and flexible MOQ for all business sizes.' },
    { icon: '🚚', title: 'Reliable Delivery',       desc: 'Pan-India shipping with careful packaging. Your orders arrive safely and on time, every time.' },
    { icon: '🤝', title: 'Decade of Trust',         desc: 'With 10+ years of experience, we have built a reputation for honesty and long-term relationships.' },
    { icon: '📦', title: 'Wide Product Range',      desc: 'Three diverse categories under one roof — stationery, bottles, and jewellery sets.' },
    { icon: '📞', title: 'Dedicated Support',       desc: 'Our friendly team is always available for product queries, custom orders, and after-sales support.' }
  ];

  readonly contact = {
    address: 'Rānipet, Tamil Nadu, India',
    phone:   '+91 98XXX XXXXX',
    email:   'sritraders@email.com',
    hours:   'Mon–Sat, 9:00 AM – 7:00 PM'
  };
}
