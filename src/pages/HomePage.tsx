import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import ArticleCard from "@/components/ArticleCard";
import { articles, heroArticle } from "@/data/articles";

function SectionBar({ title, href }: { title: string; href?: string }) {
  const navigate = useNavigate();
  return (
    <div className="lm-section-header">
      {href ? (
        <a onClick={() => navigate(href)} className="cursor-pointer">{title}</a>
      ) : (
        <span>{title}</span>
      )}
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();

  const textArticles = articles.filter((a) => !a.isFeatured && a.category !== "lifestyle");
  const secondary = articles.filter((a) => a.isFeatured && !a.isBreaking);

  const ultimasItems = articles.slice(0, 4);

  return (
    <Layout>
      <div className="mb-1">
        <ArticleCard article={heroArticle} variant="hero" showBullets />
      </div>
      <div className="em-divider" />

      {secondary.map((a, i) => (
        <div key={a.id}>
          <ArticleCard article={a} variant="text" showBullets={i === 0} />
          {textArticles.slice(i * 1, i * 1 + 1).map((t) => (
            <p key={t.id}
              className="text-sm  mt-1.5 cursor-pointer hover:text-em-blue leading-snug"
              onClick={() => navigate(`/article/${t.slug}`)}
            >
              <span className="font-bold">• {t.kicker && <em className="lm-kicker not-italic">{t.kicker}.</em>} </span>
              {t.title}
            </p>
          ))}
          <div className="em-divider" />
        </div>
      ))}

      <SectionBar title="HIGHLIGHTS" />
      {articles[6] && (
        <div className="mb-6">
          <ArticleCard article={articles[6]!} variant="hero" showBullets />
          <div className="em-divider" />
        </div>
      )}

      {articles[4] && articles[5] && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <ArticleCard article={articles[4]!} variant="two-col" />
            <div className="border-l lm-border pl-3">
              <ArticleCard article={articles[5]!} variant="two-col" />
            </div>
          </div>
          <div className="em-divider" />
        </>
      )}

      <SectionBar title="FEATURED" />
      <div className="mb-3">
        {/* Featured image article */}
        {articles[3] && <ArticleCard article={articles[3]!} variant="hero" />}
      </div>
      <div className="border lm-border p-3 mb-3">
        <p className="text-xxs font-bold uppercase tracking-widest mb-2">LATEST STORIES</p>
        <ul>
          {ultimasItems.map((a, i) => (
            <li key={a.id} className={i < ultimasItems.length - 1 ? "lm-divider pb-0 mb-2" : ""}>
              <p
                className="text-sm  leading-snug cursor-pointer hover:text-em-blue"
                onClick={() => navigate(`/article/${a.slug}`)}
              >
                {a.kicker && <strong className="lm-kicker">{a.kicker}. </strong>}
                {a.title}
              </p>
            </li>
          ))}
        </ul>
        <div className="text-right mt-2">
          <button onClick={() => navigate("/section/featured")} className="text-xs font-bold  hover:text-em-blue">see more ›</button>
        </div>
      </div>
      <div className="em-divider" />

      <div className="grid grid-cols-2 gap-0">
        <div className="pr-3 pb-3 border-b border-r lm-border">
          <SectionBar title="Music ›" href="/section/music" />
          {articles.filter(a => a.category === "music")[0] && (
            <ArticleCard article={articles.filter(a => a.category === "music")[0]!} variant="sm-col" />
          )}        </div>
        <div className="pl-3 pb-3 border-b lm-border">
          <SectionBar title="International ›" href="/section/international" />
          {articles.filter(a => a.category === "international")[0] && (
            <ArticleCard article={articles.filter(a => a.category === "international")[0]!} variant="sm-col" />
          )}
        </div>
        <div className="pr-3 pt-3 border-r lm-border">
          <SectionBar title="Lifestyle ›" href="/section/lifestyle" />
          {articles.filter(a => a.category === "lifestyle")[0] && (
            <ArticleCard article={articles.filter(a => a.category === "lifestyle")[0]!} variant="sm-col" />
          )}        </div>
        <div className="pl-3 pt-3">
          <SectionBar title="Featured ›" href="/section/featured" />
          {articles.filter(a => a.category === "featured")[1] && (
            <ArticleCard article={articles.filter(a => a.category === "featured")[1]!} variant="sm-col" />
          )}
        </div>
      </div>
      <div className="em-divider" />

      <SectionBar title="TODAY'S TOP" />
      {articles.slice(0, 3).map((a) => (
        <div key={a.id}>
          <ArticleCard article={a} variant="thumb" />
          <div className="em-divider" />
        </div>
      ))}
    </Layout>
  );
}
