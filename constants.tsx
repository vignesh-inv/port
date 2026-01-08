
import { Section, UIKit, Project, BlogPost } from './types';

export const UI_KITS: UIKit[] = [
  {
    id: '1',
    title: 'SkillUp',
    subtitle: 'Flutter E-Learning UI Kit',
    description: 'Comprehensive UI kit for e-learning and educational applications. 34+ pre-built screens covering authentication, course management, etc.',
    image: 'https://picsum.photos/seed/skillup/800/600',
    screens: '40+ Screens',
    category: 'E-Commerce',
    features: ['Made with Flutter', 'Fully Customizable', 'Easy To Use'],
    tags: ['Education', 'Learning']
  },
  {
    id: '2',
    title: 'Fixy',
    subtitle: 'Home Services Flutter UI Kit',
    description: 'Complete Flutter UI kit for home service apps with 40+ screens, booking system, chat, payments. Built with clean architecture.',
    image: 'https://picsum.photos/seed/fixy/800/600',
    screens: '40+ Screens',
    category: 'Home Services',
    features: ['Clean Architecture', 'Riverpod', 'Dark Mode'],
    tags: ['Service', 'Home']
  },
  {
    id: '3',
    title: 'xState',
    subtitle: 'Real Estate Mobile App UI Kit',
    description: 'Advanced Flutter real estate UI kit with AI search, unit search, and property management screens. Perfect for real estate startups.',
    image: 'https://picsum.photos/seed/xstate/800/600',
    screens: '50+ Screens',
    category: 'Real Estate',
    features: ['AI-Powered', 'Smooth Transitions', 'Scalable'],
    tags: ['Property', 'AI']
  },
  {
    id: '4',
    title: 'FinTech Pro',
    subtitle: 'Flutter Banking UI Kit',
    description: 'Professional banking and financial management UI kit. Secure design patterns, financial dashboards, and transaction flows.',
    image: 'https://picsum.photos/seed/fintech/800/600',
    screens: '45+ Screens',
    category: 'Fintech',
    features: ['Secure Design', 'Data Visualization', 'Full Flows'],
    tags: ['Finance', 'Banking']
  }
];

export const PROJECTS: Project[] = [
  { id: 'p1', title: 'Flutter Event Schedule App Example', day: 64, tags: ['UI', 'Example'], thumbnail: 'https://picsum.photos/seed/p1/400/225' },
  { id: 'p2', title: 'Flutter Simple Chat UI Design', day: 63, tags: ['UI', 'Chat'], thumbnail: 'https://picsum.photos/seed/p2/400/225' },
  { id: 'p3', title: 'Flutter Simple Chat App UI Design', day: 62, tags: ['UI', 'Chat'], thumbnail: 'https://picsum.photos/seed/p3/400/225' },
  { id: 'p4', title: 'Flutter Simple Chat UI Design', day: 61, tags: ['UI', 'Chat'], thumbnail: 'https://picsum.photos/seed/p4/400/225' },
  { id: 'p5', title: 'Flutter Day 57 / 100 Days of Code', day: 57, tags: ['Design', 'Challenge'], thumbnail: 'https://picsum.photos/seed/p5/400/225' },
  { id: 'p6', title: 'Flutter UI | Product Card UI Design', day: 56, tags: ['UI', 'Design'], thumbnail: 'https://picsum.photos/seed/p6/400/225' },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Complete Guide to Flutter UI Kits in 2025',
    excerpt: 'Comprehensive guide to Flutter UI kits and templates. Learn how to choose, customize, and integrate UI kits to speed up development.',
    date: 'October 10, 2025',
    readTime: '8 min read'
  },
  {
    id: 'b2',
    title: 'Flutter vs React Native in 2025: Which is Better for Your App?',
    excerpt: 'Comparison of Flutter vs React Native for mobile development in 2025. Performance, ecosystem, and real-world insights.',
    date: 'October 5, 2025',
    readTime: '12 min read'
  },
  {
    id: 'b3',
    title: 'How to Choose the Right Flutter UI Kit for Your Project',
    excerpt: 'Expert tips on assessing code quality, design features, and ROI to make the right choice for your next mobile application.',
    date: 'October 1, 2025',
    readTime: '5 min read'
  }
];
