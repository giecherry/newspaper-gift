import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";
import { Menu } from 'lucide-react';

const NAV_ITEMS = [
  { label: "Featured", href: "/section/featured" },
  { label: "Lifestyle", href: "/section/lifestyle" },
  { label: "Business", href: "/section/business" },
  { label: "International", href: "/section/international" },
  { label: "Music", href: "/section/music" },
];

const TICKER_ITEMS = [
  "Milestone",
  "Featured",
  "Family",
  "Lifestyle",
  "Travel",
  "Celebration",
];

const HERO_ARTICLE_SLUG = "gran-celebracion-64-anos";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const today = format(new Date(), "EEEE, MMMM d, yyyy", { locale: enUS });
  const isArticleOrSection =
    location.pathname.startsWith('/section/') ||
    location.pathname.startsWith('/article/');


  const getNavItemClass = (href: string) => {
    const currentSection = location.pathname.split("/")[2];
    const itemSection = href.split("/")[2];

    const isActive = currentSection === itemSection;

    return isActive ? "font-bold text-black" : "font-medium";
  };

  return (
    <header className="w-full bg-white border-b border-gray-500">
      {/* ── MOBILE LAYOUT ────────────────────────────────── */}
      <div className="sm:hidden">
        <div className="flex items-center justify-between px-3 py-2">
          <Link to="/" className="flex items-center gap-0">
            <span style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontWeight: 700,
              fontSize: "1.45rem",
              letterSpacing: "-0.01em",
              color: "#000",
              lineHeight: 1,
            }}>
              LA
            </span>
            <img src="/logo/favicon.svg" alt="La Muchi Logo" style={{
              width: "28px",
              height: "28px",
            }} />
            <span style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontWeight: 700,
              fontSize: "1.45rem",
              letterSpacing: "-0.01em",
              color: "#000",
              lineHeight: 1,
            }}>
              MUCHI
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="text-right leading-none">
              <div style={{ fontSize: "0.6rem", fontWeight: 700, color: "#333", textTransform: "uppercase" }}>SUBSCRIBE FOR</div>
              <div style={{ fontSize: "1rem", fontWeight: 900, color: "#000", letterSpacing: "-0.02em" }}>Stories</div>
              <div style={{ fontSize: "0.6rem", color: "#333", textTransform: "uppercase" }}>/YEAR</div>
            </div>
            <Menu size={28} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" />
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav className="border-b  bg-white">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="border-b last:border-b-0">
                  <button
                    onClick={() => { navigate(item.href); setMenuOpen(false); }}
                    className={`w-full text-left px-4 py-3 text-sm font-bold  hover:text-em-blue ${getNavItemClass(item.href) ? "font-extrabold" : "font-bold"}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      {/* ── DESKTOP LAYOUT ───────────────────────────────── */}
      <div className="hidden sm:block">
        {/* Ticker row */}
        <div className="max-w-7xl mx-auto px-4 py-0.5 flex items-center gap-3 overflow-x-auto text-[#a7a7a7]" style={{ fontSize: "0.6rem" }}>
          <span className="font-bold whitespace-nowrap" style={{ letterSpacing: "0.04em" }}>LATEST</span>
          {TICKER_ITEMS.map((t, i) => (
            <Link to={`/article/${HERO_ARTICLE_SLUG}`} key={i}>
              <span key={i} className=" cursor-pointer whitespace-nowrap after:content-['|'] after:mx-2 after:text-em-border last:after:content-none">
                {t}
              </span>
            </Link>
          ))}
        </div>


        {isArticleOrSection ? (
          <div className="max-w-7xl mx-auto px-4 py-1">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-1 flex-wrap">
                <span className="text-2xl font-bold">LA</span>
                <img src="/logo/favicon.svg" className="w-6 h-6" />
                <span className="text-2xl font-bold">MUCHI</span>
              </Link>
              <nav className="flex gap-2 flex-1 justify-center">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => navigate(item.href)}
                    className={`hover:text-em-blue whitespace-nowrap ${getNavItemClass(item.href)}`}
                    style={{ fontSize: "0.8rem" }}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="flex items-baseline gap-1 text-right leading-none min-w-[120px] bg-[#f5f5f5] px-2 py-0.5 rounded flex-wrap">
                <div className="text-[0.8rem] uppercase">ONLY</div>
                <div className="text-lg font-black">2 Stories</div>
                <div className="text-[0.8rem] uppercase text-gray-500">/YEAR</div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="max-w-7xl mx-auto flex justify-between px-4 py-4 ">
              <div style={{ fontSize: "0.75rem", color: "#666" }} className="capitalize min-w-[140px]">
                {today}
              </div>
              <Link to="/" className="flex items-center gap-1">
                <span style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  fontWeight: 700,
                  fontSize: "2.5rem",
                  letterSpacing: "-0.01em",
                  color: "#000",
                  lineHeight: 1,
                }}>
                  LA
                </span>
                <img src="/logo/favicon.svg" alt="La Muchi Logo" style={{
                  width: "2.5rem",
                  height: "2.5rem",
                }} />
                <span style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  fontWeight: 700,
                  fontSize: "2.5rem",
                  letterSpacing: "-0.01em",
                  color: "#000",
                  lineHeight: 1,
                }}>
                  MUCHI
                </span>
              </Link>
              <div className="flex items-center gap-3 min-w-[140px] justify-end">
                <div className="text-center leading-none bg-[#56829d] pt-[1px] px-3 py-4 rounded-b-full rounded rounded-t-none">
                  <div style={{ fontSize: "0.6rem", color: "#333" }}>SUBSCRIBE for</div>
                  <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "#000", letterSpacing: "-0.02em" }}>2 Stories</div>
                  <div style={{ fontSize: "0.6rem", color: "#333" }}>/YEAR</div>
                </div>
                <button className="" aria-label="Buscar">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Nav row */}
            <div className="border-t border-gray-500">
              <nav className="flex justify-center flex-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => navigate(item.href)}
                    className={`px-3 py-2.5  hover:text-em-blue whitespace-nowrap ${getNavItemClass(item.href)}`}
                    style={{ fontSize: "0.8rem", fontWeight: 500 }}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </>)}

      </div>

    </header>
  );
}
