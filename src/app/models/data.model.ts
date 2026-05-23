export interface Product {
  id: string;
  emoji: string;
  thumbClass: string;
  tagClass: string;
  tag: string;
  title: string;
  desc: string;
  features: string[];
}

export interface Client {
  emoji: string;
  name: string;
  type: string;
  location: string;
}

export interface Testimonial {
  category: string;
  catClass: string;
  text: string;
  stars: number;
  initials: string;
  avatarClass: string;
  name: string;
  role: string;
}

export interface WhyCard {
  icon: string;
  title: string;
  desc: string;
}

export interface Stat {
  num: string;
  label: string;
}

export interface Enquiry {
  name: string;
  phone: string;
  email: string;
  product: string;
  message: string;
}
