export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  image: string;
  content: string;
  rating: number;
  tags: string[];
  metrics?: string;
}

export interface BonusItem {
  title: string;
  value: string;
  description: string;
  icon: string;
}

export interface PainPoint {
  problem: string;
  consequence: string;
  solution: string;
}

export interface DayStep {
  day: number;
  title: string;
  description: string;
  deliverable: string;
}
