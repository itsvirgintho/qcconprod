import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import pdfIndex from "../data/pdf-index.json";

export const metadata: Metadata = {
  title: "Products | QC Construction Products",
  description:
    "Explore QC Construction Products systems: integral color, stains and dyes, overlayments, hardeners and releases, and performance sealers. Download product bulletins and SDS resources.",
};

const systemFamilies = [
  {
    title: "Integral Color Systems",
    description:
      "Integral color admixtures for cast-in-place and paving applications with consistent batching, UV stability, and long-term fade resistance.",
    items: ["QC ColorTech", "QC ColorTech E"],
  },
  {
    title: "Stains and Dyes",
    description:
      "Penetrating and reactive stains and dyes for architectural surfaces, renovations, and expressive finishes.",
    items: [
      "QC Patina Stain",
      "QC CemTint",
      "QC Concrete Dye",
      "Renew by QC Solid and Translucent Stains",
    ],
  },
  {
    title: "Overlayments",
    description:
      "Resurface existing concrete with micro-toppings, stampable overlays, and repair-ready mixes.",
    items: ["QC Concrete Resurfacer", "QC Concrete Resurfacer HD", "QC Thin-Pave NI"],
  },
  {
    title: "Hardeners and Releases",
    description:
      "Dry-shake hardeners and release agents for imprinting depth, color richness, and wear resistance.",
    items: [
      "QC Color Hardener",
      "QC Color Hardener HD",
      "QC Release Powder II",
      "QC Liquid Release",
      "QC Liquid Release Advantage",
    ],
  },
  {
    title: "Cures, Sealers, and Maintenance",
    description:
      "Protect, enhance, and maintain decorative concrete with cure and seals, floor finishes, and maintenance solutions.",
    items: [
      "QC Cure & Seal",
      "QC Sealers (SS18, SS23, SS27)",
      "QC Ultra Seal 100 VOC",
      "QC VOC 100 WB",
      "QC Surpro SB",
      "QC Surpro WB Matte",
      "QC Cemseal",
      "QC Cemguard",
    ],
  },
  {
    title: "Additives and Performance Tools",
    description:
      "Jobsite-ready additives and specialty products for slip resistance, workability, and finish tuning.",
    items: [
      "QC Sure Trac / Extra Sure Trac",
      "QC Colorwax",
      "QC Fibers",
      "QC Flattening Agent",
      "QC Tint Concentrates",
      "QC Crack Repair Kit",
    ],
  },
];

const qcGreenHighlights = [
  "Renew by QC",
  "QC CemTint",
  "QC Concrete Dye",
  "QC Cemseal VOC 100",
  "QC Ultra Seal VOC 100",
  "QC Surpro WB Matte",
  "QC Floor Finishes",
];

export default function ProductsPage() {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: systemFamilies.map((family, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: family.title,
    })),
  };

  return (
    <div className="site">
      <SiteHeader />

      <main id="content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
        <section className="hero page-hero">
          <div className="container">
            <p className="eyebrow">Products and Systems</p>
            <h1 className="hero-title">QC Construction Products Portfolio</h1>
            <p className="lead">
              Explore the full spectrum of architectural concrete products -
              from integral color systems to overlayments, stains, sealers, and
              maintenance solutions. Each system is supported by technical
              documentation, color charts, and specification-ready resources.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">System Families</p>
              <h2>Organized by material intent and jobsite flow</h2>
              <p>
                QC product families are built to be specified together. Use the
                groupings below to build complete systems for new construction,
                renovation, and high-performance exterior concrete.
              </p>
            </div>
            <div className="grid three">
              {systemFamilies.map((family) => (
                <article className="card" key={family.title}>
                  <h3>{family.title}</h3>
                  <p className="muted">{family.description}</p>
                  <ul className="card-list">
                    {family.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container split">
            <div>
              <p className="eyebrow">QC Green</p>
              <h2>Low-VOC, LEED-conscious systems</h2>
              <p>
                The QC Green line highlights low-VOC and water-based solutions
                across stains, sealers, and floor finishes. Use these systems
                to support sustainable specifications and environmentally
                conscious projects.
              </p>
              <div className="tag-row">
                {qcGreenHighlights.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
            <div className="card callout">
              <h3>Imprint Technologies Tools</h3>
              <p className="muted">
                QC Construction Products is the exclusive U.S. distributor for
                Imprint Technologies imprinting tools, seamless texture mats,
                and accessories.
              </p>
              <a href="/resources">Explore Technical Resources</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container split">
            <div>
              <p className="eyebrow">Renew by QC</p>
              <h2>Ultra-low VOC concrete stains</h2>
              <p>
                Renew by QC is a non-hazardous, water-based concrete staining
                line free of acid and acrylics. It is designed to rejuvenate
                existing surfaces or plain concrete without altering texture and
                is available in 42 standard colors.
              </p>
              <a className="button ghost" href="/color-charts">
                View Renew by QC Colors
              </a>
            </div>
            <div className="card">
              <h3>Renew by QC Line</h3>
              <ul className="card-list">
                <li>Solid Color Stain (penetrating, breathable finish)</li>
                <li>Translucent Stain (antiquing effect)</li>
                <li>Renew by QC Primer</li>
                <li>Renew by QC Color Additive</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Product Information Bulletins</p>
              <h2>Download technical bulletins</h2>
              <p>
                Each product bulletin covers application steps, coverage, and
                performance guidance. Access the full library or jump to safety
                data sheets and specification templates.
              </p>
              <a className="button ghost" href="/resources">
                Visit the Resource Library
              </a>
            </div>
            <div className="card">
              <ul className="two-column">
                {pdfIndex.products.productInformationBulletins.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
