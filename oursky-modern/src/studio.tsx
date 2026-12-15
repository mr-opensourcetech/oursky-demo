import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowUpRight } from "lucide-react";

export const base = import.meta.env.BASE_URL;
export const cities = ["Hong Kong", "London", "Taipei", "Tokyo", "Canada"];
const links = [
  ["/", "Home"],
  ["/works", "Works"],
  ["/services", "Services"],
  ["/about", "About"],
];
export function Header() {
  const [path] = useLocation(),
    [open, set] = useState(false);
  useEffect(() => {
    set(false);
  }, [path]);
  return (
    <header
      className="wrap row header"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <Link data-testid="link-logo" href="/" onClick={() => set(false)}>
        <img
          className="logo"
          src={base + "brand/oursky-logo.svg"}
          alt="Oursky"
        />
      </Link>
      <nav className={open ? "open" : ""}>
        {links.map(([to, title]) => (
          <Link
            data-testid={"link-" + title}
            key={to}
            href={to}
            aria-current={path === to ? "page" : undefined}
            onClick={() => set(false)}
          >
            {title}
          </Link>
        ))}
      </nav>
      <div className="flex gap-4 items-center">
        <Link
          href="/contact"
          className="btn gold"
          data-testid="link-contact"
          onClick={() => set(false)}
        >
          Contact us <ArrowUpRight />
        </Link>
        <button
          className="menu"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
          data-testid="button-menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  const [path] = useLocation();
  return (
    <footer className="foot">
      <div className="wrap">
        {path != "/contact" && (
          <div className="row section">
            <h2>Let’s build together.</h2>
            <Link href="/contact" className="btn gold" data-testid="link-start">
              Start a project <ArrowUpRight />
            </Link>
          </div>
        )}
        <div className="row footbase">
          <Link href="/" data-testid="link-footer-home">
            <img
              alt="Oursky"
              className="logo"
              src={base + "brand/oursky-logo-white.svg"}
            />
          </Link>
          <div className="flex flex-wrap gap-5 md:gap-9">
            {links.map(([to, title]) => (
              <Link key={to} href={to} data-testid={"link-footer-" + title}>
                {title}
              </Link>
            ))}
          </div>
          <a href="mailto:hello@oursky.com" data-testid="link-footer-mail">
            hello@oursky.com
          </a>
        </div>
        <div className="row flex-wrap pb-10 text-sm opacity-70">
          <span>{cities.join("　/　")}</span>© {new Date().getFullYear()} Oursky
          Limited
        </div>
      </div>
    </footer>
  );
}
