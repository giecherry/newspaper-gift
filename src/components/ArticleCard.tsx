import { useNavigate } from "react-router-dom";
import type { Article } from "@/types";
import { MessageSquare } from 'lucide-react';

interface Props {
  article: Article;
  variant?: "hero" | "lead" | "text" | "thumb" | "two-col" | "sm-col";
  showBullets?: boolean;
}

function HeadlineWithKicker({
  title,
  kicker,
  size = "md",
  onClick,
}: {
  title: string;
  kicker?: string;
  size?: "xl" | "lg" | "md" | "sm";
  onClick: () => void;
}) {
  const sizeClass =
    size === "xl" ? "text-[1.45rem] leading-[1.2]" :
      size === "lg" ? "text-[1.15rem] leading-[1.2]" :
        size === "md" ? "text-[0.95rem] leading-[1.25]" :
          "text-[0.85rem] leading-[1.25]";

  return (
    <p
      className={`lm-headline ${sizeClass} font-bold cursor-pointer hover:text-em-blue`}
      style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
      onClick={onClick}
    >
      {kicker && <><em className="lm-kicker not-italic">{kicker}.</em>{" "}</>}
      {title}
    </p>
  );
}

function Byline({ author, location, comments }: { author: string; location?: string; comments?: number }) {
  return (
    <p className="lm-byline mt-1 flex items-center">
      {author}{location ? `, ${location}` : ""}
      {comments != null && (
        <span className="ml-2 normal-case font-normal text-em-muted ">
          <MessageSquare size={12} className="inline mr-0.5" /> {comments}
        </span>
      )}
    </p>
  );
}

export default function ArticleCard({ article, variant = "text", showBullets = false }: Props) {
  const navigate = useNavigate();
  const go = () => navigate(`/article/${article.slug}`);

  const ImagePlaceholder = ({ className = "" }: { className?: string }) =>
    article.imageUrl ? (
      <img src={article.imageUrl} alt={article.title} className={`object-cover w-full h-full ${className}`} />
    ) : (
      <img src="/images/family.jpg" alt={article.title} className={`object-cover w-full h-full ${className}`} />
    );

  if (variant === "hero") {
    return (
      <article>
        <div className="w-full aspect-[16/10] overflow-hidden cursor-pointer" onClick={go}>
          <ImagePlaceholder />
        </div>
        <div className="mt-2">
          <HeadlineWithKicker title={article.title} kicker={article.kicker} size="xl" onClick={go} />
          {article.subtitle && (
            <p className="text-sm  mt-1 leading-snug font-serif">{article.subtitle}</p>
          )}
          {showBullets && article.bullets?.map((b, i) => (
            <p key={i} className="lm-bullet mt-1">
              <strong>{b.label}.</strong> {b.text}
            </p>
          ))}
          <Byline author={article.author} location={article.location} comments={article.comments} />
        </div>
      </article>
    );
  }

  if (variant === "lead") {
    return (
      <article>
        <div className="w-full aspect-[16/10] overflow-hidden cursor-pointer mb-2" onClick={go}>
          <ImagePlaceholder />
        </div>
        <HeadlineWithKicker title={article.title} kicker={article.kicker} size="lg" onClick={go} />
        {showBullets && article.bullets?.map((b, i) => (
          <p key={i} className="lm-bullet mt-1">
            <strong>{b.label}.</strong> {b.text}
          </p>
        ))}
        <Byline author={article.author} location={article.location} comments={article.comments} />
      </article>
    );
  }

  if (variant === "two-col") {
    return (
      <article>
        <div className="w-full aspect-[4/3] overflow-hidden cursor-pointer mb-1.5" onClick={go}>
          <ImagePlaceholder />
        </div>
        <HeadlineWithKicker title={article.title} kicker={article.kicker} size="md" onClick={go} />
        <Byline author={article.author} location={article.location} comments={article.comments} />
      </article>
    );
  }

  if (variant === "sm-col") {
    return (
      <article>
        <div className="w-full aspect-video overflow-hidden cursor-pointer mb-1.5" onClick={go}>
          <ImagePlaceholder />
        </div>
        <HeadlineWithKicker title={article.title} kicker={article.kicker} size="md" onClick={go} />
        <Byline author={article.author} location={article.location} comments={article.comments} />
      </article>
    );
  }

  if (variant === "thumb") {
    return (
      <article className="flex gap-3 items-start">
        <div className="flex-1 min-w-0">
          <HeadlineWithKicker title={article.title} kicker={article.kicker} size="sm" onClick={go} />
          <Byline author={article.author} location={article.location} comments={article.comments} />
        </div>
        <div className="flex-shrink-0 w-20 h-14 overflow-hidden cursor-pointer mb-2" onClick={go}>
          <ImagePlaceholder />
        </div>
      </article>
    );
  }

  return (
    <article>
      <HeadlineWithKicker title={article.title} kicker={article.kicker} size="md" onClick={go} />
      {showBullets && article.bullets?.map((b, i) => (
        <p key={i} className="lm-bullet mt-1">
          <b>{b.label}.</b> {b.text}
        </p>
      ))}
      <Byline author={article.author} location={article.location} comments={article.comments} />
    </article>
  );
}
