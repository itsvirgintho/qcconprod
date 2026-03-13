import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "Distributors | QC Construction Products",
  description:
    "Distribution support, literature access, and product ordering assistance for QC Construction Products partners.",
};

const distributorBenefits = [
  "Product ordering support and regional logistics",
  "Access to QC literature, PIBs, and SDS documents",
  "Color chart and sample coordination",
  "Marketing and specification support for local markets",
  "Training on system selection and application",
];

export default function DistributorsPage() {
  return (
    <div className="site">
      <SiteHeader />

      <main id="content">
        <section className="hero page-hero">
          <div className="container">
            <p className="eyebrow">Distributors</p>
            <h1 className="hero-title">Partner With QC Construction Products</h1>
            <p className="lead">
              QC Construction Products partners with distributors to bring
              architectural concrete systems to market with clear technical
              support, literature access, and responsive service.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container split">
            <div>
              <p className="eyebrow">Distributor Support</p>
              <h2>Tools to sell and support QC systems</h2>
              <ul className="card-list">
                {distributorBenefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="card callout">
              <h3>Need literature or access?</h3>
              <p className="muted">
                Contact QC Construction Products for distribution details, login
                access, and literature ordering for online product and document
                requests.
              </p>
              <a href="/contacts">Contact QC</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Resource Access</p>
              <h2>Everything your team needs</h2>
              <p>
                Distributors can access product bulletins, SDS documentation,
                color charts, and specification templates to support clients and
                installers.
              </p>
            </div>
            <div className="grid three">
              <article className="card">
                <h3>Product Bulletins</h3>
                <p>
                  Full library of QC product bulletins for education and
                  submittals.
                </p>
                <a href="/resources">Explore Bulletins</a>
              </article>
              <article className="card">
                <h3>Color Guides</h3>
                <p>
                  Color chart guides across integral color, overlays, and
                  stains.
                </p>
                <a href="/color-charts">View Color Charts</a>
              </article>
              <article className="card">
                <h3>Spec Templates</h3>
                <p>
                  CSI-format templates to support architect and engineer
                  requirements.
                </p>
                <a href="/architects-specifiers">Download Specs</a>
              </article>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
