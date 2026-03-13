import Image from "next/image";
import qcLogo from "../qcconprod-logo.avif";
import { navGroups, navSingles } from "./site-data";

export default function SiteHeader() {
  const navContent = (
    <>
      {navSingles.slice(0, 1).map((link) => (
        <a key={link.href} className="nav-link" href={link.href}>
          {link.label}
        </a>
      ))}
      {navGroups.map((group) => (
        <details className="nav-group" key={group.label}>
          <summary className="nav-trigger">{group.label}</summary>
          <div className="nav-menu" role="menu">
            {group.links.map((link) => (
              <a
                key={link.href}
                className="nav-menu-item"
                role="menuitem"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>
        </details>
      ))}
      {navSingles.slice(1).map((link) => (
        <a key={link.href} className="nav-link" href={link.href}>
          {link.label}
        </a>
      ))}
    </>
  );

  return (
    <header className="site-header">
      <div className="container nav">
        <a className="brand" href="/" aria-label="QC Construction Products home">
          <Image
            className="brand-logo"
            src={qcLogo}
            alt="QC Construction Products logo"
            priority
          />
          <div>
            <span className="brand-title">QC Construction Products</span>
            <span className="brand-sub">Architectural Concrete Systems</span>
          </div>
        </a>
        <nav className="nav-links nav-desktop" aria-label="Primary">
          {navContent}
        </nav>
        <details className="nav-mobile">
          <summary className="nav-burger" aria-label="Open menu">
            <span className="burger-lines" />
          </summary>
          <div className="nav-mobile-panel">
            <nav className="nav-links nav-mobile-list" aria-label="Primary">
              {navContent}
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
