
export enum Category {
  BOYS = 'Boys',
  GIRLS = 'Girls',
  COUPLE = 'Couple',
  KIDS = 'Kids'
}

export interface Prompt {
  id: string;
  title: string;
  content: string;
  description: string;
  category: Category;
  tags: string[];
  createdAt: number;
  author: string;
  likes: number;
  demoImage?: string; // Base64 or URL
  isFavorite?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string; // Base64 data URI
  timestamp: number;
  isError?: boolean;
}
