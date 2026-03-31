import { LucideIcon, School, Star, FlaskConical, Calculator } from 'lucide-react';

export interface Program {
  id: string;
  title: string;
  yearGroup: string;
  description: string;
  features: string[];
  tag: string;
  icon: any;
  color: 'primary' | 'dark';
  focusAreas?: string[];
  subFeatures?: { icon: any; title: string; desc: string }[];
}

export const PROGRAM_DATA: Program[] = [
  {
    id: 'eleven-plus',
    title: 'Eleven Plus',
    yearGroup: 'Year 5',
    description: 'Our flagship 5-hour weekly sessions provide intensive training in CEM/GL frameworks, verbal reasoning, and non-verbal logic.',
    features: [
      'Mock Exams & Timed Assessments',
      'Advanced Vocabulary Expansion'
    ],
    tag: '5-hour Weekly Sessions',
    icon: School,
    color: 'primary'
  },
  {
    id: 'sats-prep',
    title: 'SATs Prep',
    yearGroup: 'Year 6',
    description: 'Mastering the fundamentals of English and Mathematics for top-tier SATs results.',
    features: [],
    focusAreas: ['English Literacy', 'Applied Maths'],
    tag: '3-hour Cycles',
    icon: Star,
    color: 'dark'
  },
  {
    id: 'gcse-mastery',
    title: 'GCSE Mastery',
    yearGroup: 'Year 10-11',
    description: 'Structured 3-hour cycles designed to bridge the gap between curriculum knowledge and exam performance across English, Maths, and Sciences.',
    features: [],
    subFeatures: [
      { icon: FlaskConical, title: 'Triple Science', desc: 'Bio, Chem, Phys Support' },
      { icon: Calculator, title: 'Higher Maths', desc: 'Problem Solving Focus' }
    ],
    tag: 'GCSE Timetable',
    icon: School,
    color: 'primary'
  }
];
