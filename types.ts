
export enum Section {
  HOME = 'home',
  UI_KITS = 'ui-kits',
  FLUTTER = 'flutter',
  BLOG = 'blog',
  ABOUT = 'about'
}

export interface UIKit {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  screens: string;
  category: string;
  features: string[];
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  day: number;
  tags: string[];
  thumbnail: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}
