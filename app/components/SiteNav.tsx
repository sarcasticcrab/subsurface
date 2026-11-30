type Props = {
  active?: "build" | "deploy" | "map";
  /** Dark text for light backgrounds (the pink parts slide). */
  tone?: "light" | "dark";
  /** Fixed over the page (landing) or in normal flow at the top of a page. */
  fixed?: boolean;
  /** Flat page-colour backing so scrolled text never runs under the nav. */
  solid?: boolean;
  /** The landing page uses the logo without its tagline, since its first headline is the tagline. */
  noTagline?: boolean;
};

const LINKS = [
  { href: "/build", label: "Build", key: "build" },
  { href: "/deploy", label: "Deploy", key: "deploy" },
  { href: "/map", label: "Map", key: "map" },
] as const;

export default function SiteNav({ active, tone = "light", fixed = true, noTagline = false, solid = false }: Props) {
  return (
    <nav className={`site-nav${fixed ? " site-nav--fixed" : ""}${tone === "dark" ? " site-nav--dark" : ""}${solid ? " site-nav--solid" : ""}`} aria-label="Main">
      <a href="/" className="nav-logo" style={{ display: "block", lineHeight: 0 }}>
        <img src={noTagline ? "/logo-notag.svg" : "/logo.svg"} alt="Subsurface home" style={{ height: "64px", width: "auto", display: "block" }} />
      </a>
      <div className="site-nav__links">
        {LINKS.map((l) => (
          <a
            key={l.key}
            href={l.href}
            className={`site-nav__link nav-link${active === l.key ? " is-active" : ""}`}
            aria-current={active === l.key ? "page" : undefined}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
