
export interface Product {
  id: string;
  name: string;
  kva: string;
  engine: string;
  description: string;
  features: string[];
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  text: string;
  rating: number;
}
