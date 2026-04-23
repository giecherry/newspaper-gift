# La Muchi 🐾

A personalized birthday newspaper gift for my stepfather's birthday 🎂 — inspired by the classic design of **El Mundo** newspaper, but filled with custom stories, memories, and love instead. 

This is the **public version** of the project (personal details have been generalized to protect privacy), but the original was a heartfelt gift featuring curated articles about his life, interests, and special moments.

## About This Project

I built this as a unique birthday present that combines a nostalgic newspaper aesthetic with modern web design. The concept: what if a real newspaper was entirely dedicated to celebrating one person? Each "article" tells a story, each section highlights a part of who they are.

The design mimics the editorial layout and typography of Spanish newspapers while being fully interactive and web-based.

## Project structure

```
src/
├── components/
│   ├── Layout.tsx        # Wraps every page (Header + Footer)
│   ├── Header.tsx        # Logo, date, nav tabs, mobile menu
│   ├── Footer.tsx
│   ├── ArticleCard.tsx   # 4 variants: featured / secondary / compact / horizontal
│   └── SectionHeader.tsx # Red-bar section titles
├── data/
│   └── articles.ts       # Mock content
├── pages/
│   ├── HomePage.tsx      # Front page grid
│   ├── ArticlePage.tsx   # Single article (with sidebar)
│   ├── SectionPage.tsx   # Category listing
│   └── NotFoundPage.tsx
├── types/
│   └── index.ts          # Article, Category, etc.
└── index.css             # Tailwind + global styles
```

## Adding articles

Edit `src/data/articles.ts`. Each article needs:

```ts
{
  id: "unique-id",
  slug: "url-friendly-slug",
  category: "international",
  title: "...",
  subtitle: "...",
  excerpt: "...",
  body: "<p>HTML content here</p>",
  author: "...",
  publishedAt: "2026-04-15T08:00:00Z",
  isFeatured: true,
  isBreaking: true,
  imageUrl: "/images/my-photo.jpg",
  readingTimeMinutes: 3,
}
```