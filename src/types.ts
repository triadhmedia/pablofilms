export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  videoUrl?: string; // YouTube or Vimeo embed for high fidelity demonstration
  year: string;
  duration: string;
  specs: string; // Camera specs / equipment used (e.g., FX3 | 4K 10-bit)
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  comment: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string;
}
