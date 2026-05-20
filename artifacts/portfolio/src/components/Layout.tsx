import { Link, useLocation } from "wouter";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="site-header" role="banner">
        <div className="header-inner">
          <Link href="/" className="site-logo" aria-label="Thiranex Portfolio — Home">
            Thiranex
          </Link>
          <nav className="main-nav" role="navigation" aria-label="Main Navigation">
            <ul>
              <li>
                <Link href="/" aria-current={location === "/" ? "page" : undefined}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/projects" aria-current={location === "/projects" ? "page" : undefined}>
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" aria-current={location === "/contact" ? "page" : undefined}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="site-main" id="main-content" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="footer-inner">
          <nav aria-label="Footer Navigation">
            <ul className="footer-nav-list">
              <li>
                <Link href="/" aria-current={location === "/" ? "page" : undefined}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/projects" aria-current={location === "/projects" ? "page" : undefined}>
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" aria-current={location === "/contact" ? "page" : undefined}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <p className="footer-note">
            © <time dateTime="2026">2026</time> Thiranex Portfolio. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
