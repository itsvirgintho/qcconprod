import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import pdfIndex from "../data/pdf-index.json";

export const metadata: Metadata = {
  title: "Color Charts | QC Construction Products",
  description:
    "Download QC Construction Products color charts for integral color systems, hardeners and releases, overlayments, stains, dyes, and Renew by QC.",
};

const chartSections = [
  {
    key: "integral-color",
    title: "Integral Color",
    description:
      "Color guides for QC ColorTech and QC ColorTech E integral color systems.",
  },
  {
    key: "hardeners-&-releases",
    title: "Hardeners and Releases",
    description:
      "Color hardener and release powder references for imprinting systems.",
  },
  {
    key: "overlayments",
    title: "Overlayments",
    description: "Overlay color guides for resurfacing and stampable systems.",
  },
  {
    key: "stains-&-dyes",
    title: "Stains and Dyes",
    description: "Penetrating and reactive stain color guides.",
  },
];

const normalizeLabel = (label: string) =>
  label
    .replace("Rewew", "Renew")
    .replace("Ch Color", "CH Color")
    .replace("Color Guide", "Color Guide");

export default function ColorChartsPage() {
  return (
    <div className="site">
      <SiteHeader />

      <main id="content">
        <section className="hero page-hero">
          <div className="container">
            <p className="eyebrow">Color Charts</p>
            <h1 className="hero-title">Color Intelligence Library</h1>
            <p className="lead">
              Access downloadable color guides for QC Construction Products
              systems. Printed samples should always be used for final color
              selection and specification.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Downloadable Guides</p>
              <h2>Color charts by system</h2>
              <p>
                Each guide below provides a visual reference to the QC color
                system. Variations in screen settings and substrates can change
                perceived color, so request samples for final approvals.
              </p>
            </div>
            <div className="resource-grid">
              {chartSections.map((section) => {
                const items =
                  pdfIndex.colorCharts[
                    section.key as keyof typeof pdfIndex.colorCharts
                  ];
                return (
                  <details className="resource-group" key={section.key}>
                    <summary>
                      {section.title} <span>{items.length} guides</span>
                    </summary>
                    <p className="muted">{section.description}</p>
                    <ul className="resource-list">
                      {items.map((item) => (
                        <li key={item.href}>
                          <a href={item.href} target="_blank" rel="noreferrer">
                            {normalizeLabel(item.label)}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
