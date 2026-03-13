import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "Architects & Specifiers | QC Construction Products",
  description:
    "Specification-ready resources, CSI templates, and AIA/CES presentation support for QC Construction Products systems.",
};

const specSections = [
  {
    title: "Hardeners",
    items: [
      {
        label: "02752 Concrete Paving Color Hardener (Dry Shake)",
        path: "/pdfs/architects:specifiers/specifications/hardeners/qc-color-hardener/02752-concrete-paving-color-hardener-(dry-Shake).doc",
      },
      {
        label: "03362 Color Hardener Dry Shake",
        path: "/pdfs/architects:specifiers/specifications/hardeners/qc-color-hardener/03362-color-hardener-dry-shake.doc",
      },
      {
        label: "03362 Color Hardener Dry Shake (With Stamp)",
        path: "/pdfs/architects:specifiers/specifications/hardeners/qc-color-hardener/03362-color-hardener-dry-shake-(w-stamp).doc",
      },
    ],
  },
  {
    title: "Integral Color",
    items: [
      {
        label: "02751 Concrete Paving Integral Color Spec",
        path: "/pdfs/architects:specifiers/specifications/integral-color/qc-colortech-e-(economical-color)/02751-concrete-paving-integral-color-spec.doc",
      },
      {
        label: "03310 Cast-In-Place Integral Color Spec",
        path: "/pdfs/architects:specifiers/specifications/integral-color/qc-colortech-e-(economical-color)/03310-cast-in-place-integral-color-spec.doc",
      },
      {
        label: "03310 Cast-In-Place Integral Color (With Stamp)",
        path: "/pdfs/architects:specifiers/specifications/integral-color/qc-colortech-e-(economical-color)/03310-cast-in-place-integral-color-(w-stamp).doc",
      },
      {
        label: "02751 Concrete Paving Integral Color Spec (Engineered)",
        path: "/pdfs/architects:specifiers/specifications/integral-color/qc-colortech-e-(engineered-color)/02751-concrete-paving-Integral-color-spec.doc",
      },
      {
        label: "03310 Cast-In-Place Integral Color Spec (Engineered)",
        path: "/pdfs/architects:specifiers/specifications/integral-color/qc-colortech-e-(engineered-color)/03310-cast-in-place-integral-color-spec.doc",
      },
      {
        label: "03310 Cast-In-Place Integral Color (Engineered, With Stamp)",
        path: "/pdfs/architects:specifiers/specifications/integral-color/qc-colortech-e-(engineered-color)/03310-cast-in-place-integral-color-(w-stamp).doc",
      },
    ],
  },
  {
    title: "Overlayments",
    items: [
      {
        label: "03920 Ultra Thin Overlay Spec (Concrete Resurfacer)",
        path: "/pdfs/architects:specifiers/specifications/overlayments/qc-concrete-resurfacers-(ultra-thin-overlays)/03920-ultrathin-overlay-spec-(concreteresurfacer).doc",
      },
      {
        label: "03530 Stampable Overlay Spec (Thin-Pave NI)",
        path: "/pdfs/architects:specifiers/specifications/overlayments/qc-thin-pave-ni-(stampable-overlay)/03530-stampable-overlay-spec-(thinpave).doc",
      },
    ],
  },
  {
    title: "Stains and Dyes",
    items: [
      {
        label: "09610 Penetrating Stain Concrete Spec (CemTint)",
        path: "/pdfs/architects:specifiers/specifications/stains-&-dyes/qc-cemtint-(penetrating-stain)/09610-penetrating-stain-concrete-spec-(cemtint).DOC",
      },
      {
        label: "02753 Concrete Paving Chemical Stained",
        path: "/pdfs/architects:specifiers/specifications/stains-&-dyes/qc-patina-stain-(reactive-stain)/02753-concrete-paving-chemical-stained Concrete.doc",
      },
      {
        label: "09870 Chemical Stained Floor Spec (Patina Stain)",
        path: "/pdfs/architects:specifiers/specifications/stains-&-dyes/qc-patina-stain-(reactive-stain)/09870-chemical-stained-floor-spec-(patinastain).doc",
      },
      {
        label: "09610 Renew by QC CSI Spec",
        path: "/pdfs/architects:specifiers/specifications/stains-&-dyes/renew-by-qc/09610-renew-by-qc-csi-spec-rev.doc",
      },
    ],
  },
];

export default function ArchitectsSpecifiersPage() {
  return (
    <div className="site">
      <SiteHeader />

      <main id="content">
        <section className="hero page-hero">
          <div className="container">
            <p className="eyebrow">Architects / Specifiers</p>
            <h1 className="hero-title">Specification-Ready Support</h1>
            <p className="lead">
              QC Construction Products supports the specification process with
              CSI-ready templates, AIA/CES presentations, and technical
              consultation for architectural concrete color, overlay, and
              sealer systems.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container split">
            <div>
              <p className="eyebrow">Design + Performance</p>
              <h2>Tools that help you specify with confidence</h2>
              <p>
                Coordinate color, durability, VOC targets, and installation
                sequencing with QC technical support, color charts, and
                ready-to-edit CSI templates.
              </p>
              <div className="tag-row">
                <span>AIA/CES Presentations</span>
                <span>CSI Templates</span>
                <span>Color Guides</span>
                <span>Technical Consults</span>
              </div>
            </div>
            <div className="card callout">
              <h3>Need submittals fast?</h3>
              <p className="muted">
                Use the resource library for SDS and PIB documentation, then
                contact QC for project-specific support and sample boards.
              </p>
              <a href="/resources">Visit the Resource Library</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Specification Templates</p>
              <h2>Download CSI-format templates</h2>
              <p>
                Templates are organized by system type to make it easy to build
                clear, project-ready sections.
              </p>
            </div>
            <div className="grid two">
              {specSections.map((section) => (
                <article className="card" key={section.title}>
                  <h3>{section.title}</h3>
                  <ul className="card-list">
                    {section.items.map((item) => (
                      <li key={item.path}>
                        <a
                          href={encodeURI(item.path)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
