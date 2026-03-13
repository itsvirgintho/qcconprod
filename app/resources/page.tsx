import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import pdfIndex from "../data/pdf-index.json";

export const metadata: Metadata = {
  title: "Resources | QC Construction Products",
  description:
    "Access QC Construction Products technical resources including Safety Data Sheets (SDS), Product Information Bulletins (PIB), color chart guides, and specification support.",
};

const categoryLabels: Record<string, string> = {
  "cures-sealers-&-maintenance-products":
    "Cures, Sealers & Maintenance Products",
  "hardeners-&-releases": "Hardeners & Releases",
  "integral-colors": "Integral Colors",
  overlayments: "Overlayments",
  "stains-&-dyes": "Stains & Dyes",
};

const normalizeLabel = (label: string) =>
  label
    .replace("Colortect", "ColorTech")
    .replace("Mapple", "Maple")
    .replace("Thisle", "Thistle")
    .replace("Rewew", "Renew")
    .replace("Nl", "NI");

export default function ResourcesPage() {
  const sdsSections = Object.entries(
    pdfIndex.products.materialSafetyDataSheets
  );

  return (
    <div className="site">
      <SiteHeader />

      <main id="content">
        <section className="hero page-hero">
          <div className="container">
            <p className="eyebrow">Resources</p>
            <h1 className="hero-title">Technical Resource Library</h1>
            <p className="lead">
              Download Safety Data Sheets, Product Information Bulletins, and
              color chart guides for QC Construction Products systems. Use these
              resources for specification, submittals, and field coordination.
            </p>
          </div>
        </section>

        <section className="section resource-band">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Safety Data Sheets</p>
              <h2>SDS documents by product category</h2>
              <p className="muted">
                Access safety data sheets for installation, handling, and
                compliance. Expand a category to view the available SDS files.
              </p>
            </div>
            <div className="resource-grid">
              {sdsSections.map(([category, items]) => (
                <details className="resource-group" key={category}>
                  <summary>
                    {categoryLabels[category] ?? category}{" "}
                    <span>{items.length} sheets</span>
                  </summary>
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
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Product Information Bulletins</p>
              <h2>Installation and performance guides</h2>
              <p>
                PIB documents include product usage, mixing guidance, and
                performance considerations for each QC system.
              </p>
            </div>
            <div className="card">
              <ul className="two-column">
                {pdfIndex.products.productInformationBulletins.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {normalizeLabel(item.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container split">
            <div>
              <p className="eyebrow">Color Charts</p>
              <h2>Finish and color guides</h2>
              <p>
                Color guides are maintained on the dedicated Color Charts page.
                Use them for initial selection and request physical samples for
                final approvals.
              </p>
              <a className="button primary" href="/color-charts">
                Go to Color Charts
              </a>
            </div>
            <div className="card callout">
              <h3>Specification Templates</h3>
              <p className="muted">
                Architects and specifiers can access CSI templates for QC
                systems, including integral color, overlayments, and stains.
              </p>
              <a href="/architects-specifiers">View Spec Templates</a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
