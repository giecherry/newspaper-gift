import { useParams, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import ArticleCard from "@/components/ArticleCard";
import { getArticlesByCategory, articles } from "@/data/articles";
import shuffleArray from "@/utils/general";
import { MessageSquare } from 'lucide-react';

function MasLeido({ items }: { items: typeof articles }) {
  const navigate = useNavigate();
  return (
    <div className="border lm-border">
      <div className="flex border-b lm-border">
        <button className="flex-1 py-2 text-xxs font-bold text-em-blue border-b-2 border-em-blue">
          Most Popular
        </button>
      </div>
      <ol className="divide-y divide-em-border">
        {items.slice(0, 5).map((a, i) => (
          <li key={a.id} className="flex items-start gap-2 p-2 cursor-pointer hover:bg-gray-50" onClick={() => navigate(`/article/${a.slug}`)}>
            <span
              className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-white font-bold"
              style={{ fontSize: "0.6rem", background: "#111" }}
            >
              {i + 1}
            </span>
            <p
              className="text-xs leading-snug text-em-text hover:text-em-blue font-serif font-bold"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {a.title}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function SectionPage() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const sectionArticles = category ? getArticlesByCategory(category) : [];
  const display = sectionArticles.length > 0 ? sectionArticles : articles;

  const [hero, ...allOtherArticles] = display;
  const masLeido = [...articles].slice(0, 5);

  const sectionTags = new Set<string>();
  display.forEach((a) => {
    if (a.tags) {
      a.tags.forEach((tag) => sectionTags.add(tag));
    }
  });

  const relatedArticles = shuffleArray(articles
    .filter((a) => {
      if (display.some((sa) => sa.id === a.id)) return false;
      return a.tags?.some((tag) => sectionTags.has(tag));
    }))
    .slice(0, 3);

  const relatedArticlesDisplay = display.length <= 3 ? relatedArticles.slice(0, 1) : relatedArticles.slice(0, 2);

  return (
    <>
      <Layout>
        <div className="flex gap-0 sm:gap-6 mt-2">
          <div className="flex-1 min-w-0 sm:border-r lm-border sm:pr-4 ">
            {hero && (
              <ArticleCard article={hero} variant="hero" />
            )}

            {allOtherArticles.length > 0 && (
              <div className="px-0 mt-4">
                <div className="border-t lm-border pt-1 mb-4">
                  <span className="text-xxs font-bold uppercase tracking-widest">
                    MORE ARTICLES FROM {hero?.category?.toUpperCase()}
                  </span>
                </div>
                {allOtherArticles.map((a, i) => (
                  <div key={a.id}>
                    <div
                      className="flex gap-3 items-start cursor-pointer group py-1"
                      onClick={() => navigate(`/article/${a.slug}`)}
                    >
                      <div className="flex-1 min-w-0">
                        <p
                          className="font-serif font-bold leading-snug text-em-text group-hover:text-em-blue"
                          style={{ fontSize: "0.88rem" }}
                        >
                          {a.kicker && (
                            <em className="not-italic" style={{ color: "#0066cc" }}>{a.kicker}. </em>
                          )}
                          {a.title}
                        </p>
                        <p className="em-byline mt-0.5">
                          {a.author}{a.location ? `, ${a.location}` : ""}
                          {a.comments != null && a.comments > 0 && (
                            <span className="ml-2 normal-case font-normal text-em-muted">
                              <MessageSquare size={14} className="inline mr-0.5" />
                              {a.comments}</span>
                          )}
                        </p>
                      </div>
                      {a.imageUrl && (
                        <div className="flex-shrink-0 overflow-hidden" style={{ width: 88, height: 60 }}>
                          <img src={a.imageUrl} alt={a.title} className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                    {i !== allOtherArticles.length - 1 && (
                      <div className="lm-divider" />
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="sm:hidden px-4 mt-6 mb-4">
              <MasLeido items={masLeido} />
            </div>

          </div>

          <aside className="hidden sm:flex flex-col gap-0" style={{ width: 220, flexShrink: 0 }}>
            <div className="flex flex-col gap-4">
              <p className="text-xxs font-bold uppercase tracking-widest">RELATED</p>
              {relatedArticlesDisplay.filter(Boolean).map((a) => (
                <div
                  key={a.id}
                  className="cursor-pointer group pb-4 border-b lm-border last:border-b-0"
                  onClick={() => navigate(`/article/${a.slug}`)}
                >
                  {a.imageUrl && (
                    <div className="w-full overflow-hidden mb-1.5" style={{ aspectRatio: "4/3" }}>
                      <img src={a.imageUrl} alt={a.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <p
                    className="font-serif font-bold leading-snug text-em-text group-hover:text-em-blue"
                    style={{ fontSize: "0.82rem" }}
                  >
                    {a.kicker && (
                      <em className="not-italic" style={{ color: "#0066cc" }}>{a.kicker}. </em>
                    )}
                    {a.title}
                  </p>
                  <p className="em-byline mt-1">
                    {a.author}{a.location ? `, ${a.location}` : ""}
                    {a.comments != null && a.comments > 0 && (
                      <span className="ml-2 normal-case font-normal text-em-muted">
                        <MessageSquare size={14} className="inline mr-0.5" />
                        {a.comments}</span>
                    )}
                  </p>
                </div>
              ))}

              <div className="mt-2">
                <MasLeido items={masLeido} />
              </div>
            </div>
          </aside>

        </div>
      </Layout >
    </>
  );
}
