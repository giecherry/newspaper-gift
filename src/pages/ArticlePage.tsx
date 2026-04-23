import { useParams, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";
import Layout from "@/components/Layout";
import ArticleCard from "@/components/ArticleCard";
import { getArticleBySlug, articles, CATEGORY_LABELS } from "@/data/articles";
import shuffleArray from "@/utils/general";
import { generateArticlePDF } from "@/utils/generatePDF";
import { MessageSquare, Share, Feather } from 'lucide-react';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const article = slug ? getArticleBySlug(slug) : undefined;

  const handleShare = () => {
    if (!article) return;
    generateArticlePDF(article);
  };

  if (!article) {
    return (
      <Layout>
        <div className="py-20 text-center">
          <p className="text-em-muted text-sm">Article not found.</p>
          <button onClick={() => navigate("/")} className="mt-4 text-em-blue text-sm font-bold hover:underline">
            ← Back to home
          </button>
        </div>
      </Layout>
    );
  }

  const updated = article.updatedAt ?? article.publishedAt;
  const dateStr = format(new Date(updated), "EEEE, MMMM d, yyyy · HH:mm", { locale: enUS });

  const relatedPool = shuffleArray(
    articles.filter((a) => {
      if (a.id === article.id) return false;

      return (
        a.category === article.category ||
        a.tags?.some(tag => article.tags?.includes(tag))
      );
    })
  );

  const displayCategory =
    (article.category && CATEGORY_LABELS[article.category]) ||
    article.category ||
    "Section";

  return (
    <>
      <Layout>
        {/* ── ARTICLE CONTENT ── */}
        <div className="max-w-7xl mx-auto bg-white">
          <div className="pt-1 pb-8 sm:max-w-none">
            {/* Section tag above title */}
            {article.kicker && (
              <p className="text-xxs font-bold uppercase tracking-widest text-em-muted mb-2">
                {displayCategory}
              </p>
            )}

            <h1 style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontWeight: 700,
              fontSize: "clamp(1.5rem, 4vw, 2.2rem)",
              lineHeight: 1.15,
              color: "#111",
              marginBottom: "0.75rem",
            }}>
              {article.title}
            </h1>

            {article.subtitle && (
              <p style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: "1.05rem",
                lineHeight: 1.45,
                color: "#444",
                marginBottom: "1rem",
              }}>
                {article.subtitle}
              </p>
            )}

            {/* Share + comments row */}
            <div className="flex items-center gap-3 mb-4">
              <button onClick={handleShare} className="flex items-center gap-1.5 border lm-border rounded-full px-3 py-1.5 text-xs  hover:border-em-blue hover:text-em-blue" title="Download as PDF">
                <Share size={14} />
              </button>
              <button onClick={() => navigate(`/section/${article.category}`)} className="flex items-center gap-1.5 border lm-border rounded-full px-3 py-1.5 text-xs  hover:border-em-blue hover:text-em-blue cursor-pointer">
                <MessageSquare size={14} />
                {article.comments != null ? `${article.comments} comments` : "Comments"}
              </button>
            </div>

            {/* Main image */}
            <div className="w-full mb-4" style={{ aspectRatio: "16/10", background: "#eee", overflow: "hidden" }}>
              {article.imageUrl ? (
                <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
              ) : (
                <img src="/images/family.jpg" alt={article.title} className="w-full h-full object-cover" />

              )}
            </div>
            {article.imageCaption && (
              <p className="text-xxs text-em-muted mb-4">{article.imageCaption}</p>
            )}

            {/* Author avatars + byline + date */}
            <div className="flex items-start gap-3 mb-5 pb-4 border-b lm-border">
              {/* Avatar placeholder circle */}
              <div className="w-9 h-9 rounded-full bg-em-topbar border lm-border flex-shrink-0 overflow-hidden flex items-center justify-center">
                <Feather size={18} className="text-em-muted" />
              </div>
              <div>
                <p className="text-sm font-bold ">{article.author}</p>
                {article.location && <p className="text-xxs text-em-muted">{article.location}</p>}
                <p className="text-xxs text-em-muted capitalize mt-0.5">
                  <strong>Updated</strong> {dateStr}
                </p>
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-3 sm:gap-6">
              <div className="sm:col-span-2 article-body"
                dangerouslySetInnerHTML={{ __html: article.body }}
              />
              <aside className="hidden sm:block">
                <div className="border lm-border p-3">
                  <p className="text-xxs font-bold uppercase tracking-widest mb-3">RELATED</p>
                  {relatedPool.slice(3, 6).map((a) => (
                    <div key={a.id} className="mb-3 pb-3 border-b lm-border last:border-b-0 last:mb-0 last:pb-0">
                      <p
                        className="text-sm font-serif font-bold leading-snug  cursor-pointer hover:text-em-blue"
                        onClick={() => navigate(`/article/${a.slug}`)}
                      >
                        {a.kicker && <em className="lm-kicker not-italic">{a.kicker} </em>}
                        {a.title}
                      </p>
                    </div>
                  ))}
                </div>
              </aside>
            </div>

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {article.tags.map((t) => (
                  <span key={t} className="border lm-border text-xxs px-2 py-1 uppercase tracking-wide text-em-muted hover:border-em-blue hover:text-em-blue cursor-pointer">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* ── RELATED articles at bottom ── */}
          <div className="border-t lm-border px-4 py-4">
            <div className="lm-section-header"><span>MORE ARTICLES</span></div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedPool.slice(0, 3).map((a) => (
                <ArticleCard key={a.id} article={a} variant="two-col" />
              ))}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
