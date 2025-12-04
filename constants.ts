
import { Prompt, Category } from './types';

export const SEED_PROMPTS: Prompt[] = [
  {
    id: '1',
    title: 'Cool Urban Portrait',
    content: 'Edit this photo of a boy to have a cool, desaturated urban look. Increase contrast, slightly cool down the temperature, and add a subtle vignette to focus on the subject.',
    description: 'Give street photography shots a moody, cinematic urban vibe.',
    category: Category.BOYS,
    tags: ['urban', 'portrait', 'moody', 'street'],
    createdAt: Date.now(),
    author: 'StreetLens',
    likes: 124,
    isFavorite: true
  },
  {
    id: '2',
    title: 'Soft Glamour Glow',
    content: 'Apply a soft glamour filter to this portrait. Smooth the skin texture gently, brighten the eyes, and add a warm, rosy tint to the highlights to create a dreamy look.',
    description: 'Enhance portraits with a soft, professional beauty retouch.',
    category: Category.GIRLS,
    tags: ['portrait', 'retouch', 'soft', 'beauty'],
    createdAt: Date.now() - 100000,
    author: 'BeautyEdit',
    likes: 215,
    isFavorite: false
  },
  {
    id: '3',
    title: 'Romantic Sunset Mood',
    content: 'Enhance the romantic atmosphere of this couple photo. amplify the golden hour colors, increase warmth, add a soft bloom to the highlights, and ensure both subjects are evenly lit.',
    description: 'Perfect for engagement shoots or romantic vacation photos.',
    category: Category.COUPLE,
    tags: ['love', 'sunset', 'warm', 'wedding'],
    createdAt: Date.now() - 200000,
    author: 'LoveStories',
    likes: 342,
    isFavorite: false
  },
  {
    id: '4',
    title: 'Bright & Playful',
    content: 'Make this photo of a child look bright and energetic. Increase saturation for primary colors, sharpen details, and brighten shadows to keep the mood happy and vibrant.',
    description: 'Bring out the energy and joy in kids photography.',
    category: Category.KIDS,
    tags: ['vibrant', 'fun', 'sharp', 'family'],
    createdAt: Date.now() - 300000,
    author: 'FamilySnaps',
    likes: 156,
    isFavorite: true
  },
  {
    id: '5',
    title: 'Sports Action Grit',
    content: 'Edit this sports photo to look intense and gritty. High clarity, high contrast, crushed blacks, and a slight grain effect to emphasize the action and movement.',
    description: 'Dramatic editing style for sports and action shots.',
    category: Category.BOYS,
    tags: ['sports', 'action', 'dramatic', 'contrast'],
    createdAt: Date.now() - 400000,
    author: 'ActionCam',
    likes: 89,
    isFavorite: false
  }
];

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.BOYS]: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  [Category.GIRLS]: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  [Category.COUPLE]: 'bg-red-500/10 text-red-400 border-red-500/20',
  [Category.KIDS]: 'bg-green-500/10 text-green-400 border-green-500/20',
};
