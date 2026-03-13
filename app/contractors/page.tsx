import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "Contractors | QC Construction Products",
  description:
    "Field-ready support, training, and technical resources for contractors installing QC Construction Products systems.",
};

const contractorSupports = [
  "Application guidance and system selection support",
  "Product information bulletins and safety data sheets",
  "Color charts and finish references for approvals",
  "Jobsite troubleshooting and technical consultation",
  "Access to imprinting tools and accessories",
];

export default function ContractorsPage() {
  return (
    <div className="site">
      <SiteHeader />

      <main id="content">
        <section className="hero page-hero">
          <div className="container">
            <p className="eyebrow">Contractors</p>
            <h1 className="hero-title">Built for the Jobsite</h1>
            <p className="lead">
              QC Construction Products equips contractors with field-tested
              systems, PIB and SDS documentation, and installation support for
              architectural concrete finishes that perform.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container split">
            <div>
              <p className="eyebrow">Field Support</p>
              <h2>Technical confidence from mix to seal</h2>
              <p>
                QC systems are designed to be installed efficiently while
                meeting performance expectations for color, texture, and
                longevity. Contractors can access technical and application
                data to keep projects on schedule.
              </p>
              <ul className="card-list">
                {contractorSupports.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="card callout">
              <h3>Need product guidance?</h3>
              <p className="muted">
                Start with the Product Information Bulletins and SDS documents,
                then connect with QC for project-specific recommendations.
              </p>
              <a href="/resources">Visit Resources</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">System Highlights</p>
              <h2>Complete systems for demanding installs</h2>
            </div>
            <div className="grid three">
              <article className="card">
                <h3>Integral Color</h3>
                <p>
                  Batching-friendly color systems that deliver consistent
                  results in cast-in-place and paving installations.
                </p>
              </article>
              <article className="card">
                <h3>Overlayments</h3>
                <p>
                  Resurfacing and stampable overlays designed for renovation,
                  repair, and texture-rich surfaces.
                </p>
              </article>
              <article className="card">
                <h3>Sealers & Maintenance</h3>
                <p>
                  Protective finishes, sealers, and maintenance solutions to
                  keep projects looking sharp after turnover.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
