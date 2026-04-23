import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { CATEGORY_LABELS } from "@/data/articles";
import { useParams, useLocation, Link } from "react-router-dom";

const HERO_ARTICLE_SLUG = "gran-celebracion-64-anos";

export default function Layout({ children }: { children: ReactNode }) {
  const { category } = useParams<{ category: string }>();
  const location = useLocation();

  const displayCategory =
    (category && CATEGORY_LABELS[category]) ||
    category ||
    "";

  const isArticleOrSection =
    location.pathname.startsWith('/section/') ||
    location.pathname.startsWith('/article/');

  const isSection = location.pathname.startsWith('/section/');
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      {isSection && (
        <>
          <div className="sm:hidden flex items-center gap-2 px-3 py-1.5 backdrop:overflow-x-auto" style={{ fontSize: "0.75rem" }}>
            <span className="lm-podcast-badge whitespace-nowrap">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><circle cx="5" cy="5" r="4" /></svg>
              PODCAST
            </span>
            <span className="text-em-muted">Check out our latest stories</span>
            <span className="mx-1 text-em-border">•</span>
            <span className="lm-directo whitespace-nowrap">FEATURED</span>
            <Link to={`/article/${HERO_ARTICLE_SLUG}`} className="text-em-muted whitespace-nowrap hover:text-em-blue">
              The Big Celebration
            </Link>
          </div>
          <div className="sm:hidden flex items-center gap-2 px-3 py-1.5 border-b border-t border-gray-500 overflow-x-auto">
            <span className="text-md font-bold uppercase">
              {displayCategory}
            </span>
          </div>
        </>
      )}
      {isArticleOrSection &&
        <div className="hidden sm:block w-full min-h-8 py-1 border-b border-gray-500">
          <div className="max-w-7xl mx-auto px-2 sm:px-4">
            <span className="text-md font-bold uppercase">
              {displayCategory}
            </span>
          </div>
        </div>
      }
      <main className="flex-1 w-full max-w-7xl mx-auto px-2 sm:px-4 py-3">
        {children}
      </main>
      <Footer />
    </div>
  );
}
