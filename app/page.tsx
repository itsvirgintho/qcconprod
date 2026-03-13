import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import pdfIndex from "./data/pdf-index.json";

export const metadata: Metadata = {
  title: "QC Construction Products | Architectural Concrete Systems",
  description:
    "Architectural concrete color technology with integral color systems, stains and dyes, overlayments, sealers, and technical resources from QC Construction Products.",
};

const pibCount = pdfIndex.products.productInformationBulletins.length;
const sdsCount = Object.values(
  pdfIndex.products.materialSafetyDataSheets
).reduce((total, items) => total + items.length, 0);
const chartCount = Object.values(pdfIndex.colorCharts).reduce(
  (total, items) => total + items.length,
  0
);

export default function Home() {
  return (
    <div className="site">
      <SiteHeader />

      <main id="content">
        <section className="hero" id="overview">
          <div className="container hero-grid">
            <div className="hero-left">
              <p className="eyebrow">QC Construction Products</p>
              <h1 className="hero-title">Architectural Concrete Systems</h1>
              <p className="hero-subtitle">
                Integral Color · Stains · Overlayments · Sealers
              </p>
              <p className="lead">
                Architectural concrete color technology engineered for
                performance, durability, and jobsite control. Explore integral
                color systems, stains and dyes, overlayments, and sealers
                supported by PIBs, SDS documents, color charts, and
                specification-ready resources.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="/products">
                  Explore Products
                </a>
                <a className="button ghost" href="/resources">
                  Technical Resources
                </a>
              </div>
              <div className="tag-row">
                <span>Integral Color</span>
                <span>Stains & Dyes</span>
                <span>Overlayments</span>
                <span>Sealers & Maintenance</span>
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-stack">
                <article className="stack-card">
                  <p className="eyebrow">QC Green</p>
                  <p>
                    Low-VOC and water-based systems designed to support
                    sustainable specifications and LEED-conscious projects.
                    Highlights include Renew by QC, QC CemTint, QC Concrete Dye,
                    QC Cemseal VOC 100, QC Ultra Seal VOC 100, QC Surpro WB
                    Matte, and QC Floor Finishes.
                  </p>
                </article>
                <article className="stack-card">
                  <p className="eyebrow">Imprint Technologies</p>
                  <p>
                    Full access to Imprint Technologies tools, seamless texture
                    mats, and accessories. QC Construction Products is the
                    exclusive U.S. distributor for IT Tools.
                  </p>
                </article>
                <article className="stack-card stat-card">
                  <div className="stat-grid">
                    <div>
                      <span className="stat-number">42</span>
                      <span className="stat-label">
                        Standard colors for Renew by QC
                      </span>
                    </div>
                    <div>
                      <span className="stat-number">{sdsCount + pibCount}</span>
                      <span className="stat-label">
                        SDS and PIB documents
                      </span>
                    </div>
                    <div>
                      <span className="stat-number">{chartCount}</span>
                      <span className="stat-label">Color chart guides</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section editorial">
          <div className="container split asym">
            <div>
              <div className="section-intro">
                <span className="section-index">01</span>
                <div>
                  <p className="section-label">Systems Index</p>
                  <h2>Systems organized by performance intent</h2>
                </div>
              </div>
              <p className="lead">
                QC product families are built to be specified together. Build
                complete systems for new construction, renovation, and high
                performance exterior concrete.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="/products">
                  View All Products
                </a>
                <a className="button ghost" href="/color-charts">
                  Color Charts
                </a>
              </div>
            </div>
            <div className="card">
              <h3>System Families</h3>
              <div className="pill-grid">
                <span className="pill">Integral Color Systems</span>
                <span className="pill">Stains and Dyes</span>
                <span className="pill">Overlayments</span>
                <span className="pill">Hardeners and Releases</span>
                <span className="pill">Cures, Sealers, Maintenance</span>
                <span className="pill">Additives and Performance Tools</span>
              </div>
              <a href="/products">Explore Product Families</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-intro">
              <span className="section-index">02</span>
              <div>
                <p className="section-label">Who We Serve</p>
                <h2>Built for specifiers, contractors, and distributors</h2>
              </div>
            </div>
            <div className="grid three">
              <article className="card">
                <h3>Architects / Specifiers</h3>
                <p>
                  AIA/CES presentations, CSI templates, and specification
                  support for architectural concrete systems.
                </p>
                <a href="/architects-specifiers">Visit Architects/Specifiers</a>
              </article>
              <article className="card">
                <h3>Contractors</h3>
                <p>
                  Application guidance, technical data, and field-ready systems
                  for consistent installation.
                </p>
                <a href="/contractors">Visit Contractors</a>
              </article>
              <article className="card">
                <h3>Distributors</h3>
                <p>
                  Literature access, ordering support, and regional market
                  coordination.
                </p>
                <a href="/distributors">Visit Distributors</a>
              </article>
            </div>
          </div>
        </section>

        <section className="section accent-band">
          <div className="container split">
            <div>
              <p className="eyebrow">Technical Library</p>
              <h2>Resources for submittals and field teams</h2>
              <p>
                Access the full resource vault for QC Construction Products,
                including safety data sheets, product information bulletins,
                color charts, and specification templates.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="/resources">
                  Open Resource Library
                </a>
                <a className="button ghost" href="/architects-specifiers">
                  Spec Support
                </a>
              </div>
            </div>
            <div className="card">
              <h3>Resource Vault Snapshot</h3>
              <ul className="card-list">
                <li>
                  <strong>{pibCount}</strong> Product Information Bulletins
                </li>
                <li>
                  <strong>{sdsCount}</strong> Safety Data Sheets
                </li>
                <li>
                  <strong>{chartCount}</strong> Color Chart Guides
                </li>
              </ul>
              <a href="/resources">Browse All Documents</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container split asym">
            <div>
              <div className="section-intro">
                <span className="section-index">03</span>
                <div>
                  <p className="section-label">Color Intelligence</p>
                  <h2>Color charts and finish guides</h2>
                </div>
              </div>
              <p className="lead">
                Access downloadable color charts and finish references for
                integral color, hardeners, overlays, and stains. Request
                physical samples for final approvals.
              </p>
              <a className="button ghost" href="/color-charts">
                Explore Color Charts
              </a>
            </div>
            <div className="card">
              <h3>Color Guide Preview</h3>
              <div className="swatch-row">
                <span className="swatch s1" />
                <span className="swatch s2" />
                <span className="swatch s3" />
                <span className="swatch s4" />
                <span className="swatch s5" />
              </div>
              <p className="muted">
                Guides available for integral color systems, stains and dyes,
                overlayments, and hardeners.
              </p>
              <a href="/color-charts">Download Guides</a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
