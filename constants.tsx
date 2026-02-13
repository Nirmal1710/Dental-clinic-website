
import React from 'react';
import { Shield, Sparkles, HeartPulse, Clock, Activity, ThumbsUp } from 'lucide-react';
import { Service, Blog } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'General Dentistry',
    description: 'Routine checkups, cleanings, and preventative care for a lifetime of healthy smiles.',
    icon: 'Shield',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Cosmetic Dentistry',
    description: 'Whitening, veneers, and smile makeovers to boost your confidence and appearance.',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Orthodontics',
    description: 'Modern solutions like Invisalign and traditional braces for perfect tooth alignment.',
    icon: 'HeartPulse',
    image: 'https://images.unsplash.com/photo-1593022356769-11f09279a05a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    title: 'Oral Surgery',
    description: 'Safe and comfortable extractions, dental implants, and wisdom tooth management.',
    icon: 'Activity',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800&auto=format&fit=crop'
  }
];

export const BLOGS: Blog[] = [
  {
    id: '1',
    title: 'How to Brush Effectively',
    videoUrl: 'https://www.youtube.com/embed/f0K_m9fD_0k',
    thumbnail: 'https://picsum.photos/seed/brush/400/225'
  },
  {
    id: '2',
    title: 'The Truth About Teeth Whitening',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://picsum.photos/seed/white/400/225'
  },
  {
    id: '3',
    title: 'Why Flossing is Non-Negotiable',
    videoUrl: 'https://www.youtube.com/embed/f0K_m9fD_0k',
    thumbnail: 'https://picsum.photos/seed/floss/400/225'
  }
];

export const DOCTORS = [
  "Dr. Sarah Mitchell (Orthodontist)",
  "Dr. James Wilson (General Surgeon)",
  "Dr. Emily Chen (Pediatric Dentist)"
];

export const SERVICE_ICONS: Record<string, React.ReactNode> = {
  Shield: <Shield className="w-8 h-8 text-blue-600" />,
  Sparkles: <Sparkles className="w-8 h-8 text-blue-600" />,
  HeartPulse: <HeartPulse className="w-8 h-8 text-blue-600" />,
  Clock: <Clock className="w-8 h-8 text-blue-600" />,
  Activity: <Activity className="w-8 h-8 text-blue-600" />,
  ThumbsUp: <ThumbsUp className="w-8 h-8 text-blue-600" />
};
