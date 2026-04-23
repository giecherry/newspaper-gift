export interface ArticleBullet {
  label: string;
  text: string;
}

export interface Article {
  id: string;
  slug: string;
  category: string;
  kicker?: string;
  title: string;
  subtitle?: string;
  excerpt?: string;
  body: string;
  author: string;
  location?: string;
  publishedAt: string;
  updatedAt?: string;
  imageUrl?: string;
  imageCaption?: string;
  isFeatured?: boolean;
  isBreaking?: boolean;
  comments?: number;
  readingTimeMinutes?: number;
  bullets?: ArticleBullet[];
  tags?: string[];
}

export interface NavSection {
  label: string;
  href: string;
  category?: string;
}
