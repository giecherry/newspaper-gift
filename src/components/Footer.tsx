const FOOTER_COLS = [
  {
    title: "Stories",
    links: ["Featured Stories", "Lifestyle", "Travel Guide", "Latest News"],
  },
  {
    title: "Culture & Arts",
    links: ["Articles", "Music", "Cultural Events", "Agenda"],
  },
  {
    title: "Editorial",
    links: ["Opinion", "Business", "International", "Featured"],
  },
  {
    title: "Company",
    links: ["About Us", "Contact Us"],
  },
];

const HERO_ARTICLE_SLUG = "gran-celebracion-64-anos";

export default function Footer() {
  return (
    <footer className="border-t lm-border mt-8 bg-white">
      <div className="max-w-7xl mx-auto py-6 px-2 sm:px-4">
        <p className="text-center text-xxs font-bold uppercase tracking-widest text-em-muted mb-4">
          RECOMMENDED READING
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-bold  mb-2">{col.title}</p>
              <ul className="space-y-1">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href={`/article/${HERO_ARTICLE_SLUG}`} className="text-xs text-em-blue hover:underline">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Logo + legal */}
        <div className="border-t lm-border pt-4 text-center">
          <div className="flex items-center justify-center gap-1 mb-2">
            <span style={{
              fontFamily: "Georgia,'Times New Roman',serif",
              fontWeight: 700, fontSize: "1.1rem", letterSpacing: "-0.01em",
            }}>LA</span>
            <img src="/logo/favicon.svg" alt="La Muchi Logo" style={{
              width: "1.3rem",
              height: "1.3rem",
            }} />
            <span style={{
              fontFamily: "Georgia,'Times New Roman',serif",
              fontWeight: 700, fontSize: "1.1rem", letterSpacing: "-0.01em",
            }}>MUCHI</span>
          </div>
          <p className="text-xxs text-em-muted mb-1">
            Editorial Team · Made with love
          </p>
          <p className="text-xxs text-em-muted mb-3 max-w-lg mx-auto leading-snug">
            All content on this publication is protected. We're glad you enjoy our stories. Reproduction and use of our work is expressly reserved without prior written permission.
          </p>

          {/* Social icons */}
          <div className="flex justify-center gap-3 mb-4">
            {["𝕏", "f", "⌁"].map((icon, i) => (
              <a key={i} href={`/article/${HERO_ARTICLE_SLUG}`} className="w-8 h-8 rounded-full border lm-border flex items-center justify-center  hover:border-em-blue hover:text-em-blue text-xs font-bold">
                {icon}
              </a>
            ))}
          </div>

          {/* Legal links */}
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xxs text-em-blue">
            {["Cookie Policy", "Privacy Policy", "Terms of Service", "About", "Contact Us"].map((l) => (
              <a key={l} href={`/article/${HERO_ARTICLE_SLUG}`} className="hover:underline">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
