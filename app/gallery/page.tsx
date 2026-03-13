import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "Gallery | QC Construction Products",
  description:
    "Explore QC Construction Products project inspiration organized by product name, system type, and installation type.",
};

const galleryGroups = [
  {
    title: "Images by Product Name",
    items: [
      "QC ColorTech-E (integral color)",
      "QC ColorTech (integral color)",
      "QC Color Hardeners",
      "QC Release Powder II",
      "QC Liquid Release Agents",
      "QC Patina Stain (reactive stain)",
      "QC CemTint (penetrating stain)",
      "QC Concrete Dye (penetrating dye)",
      "Renew by QC (solid color stain)",
      "QC Thin-Pave NI (stampable overlay)",
      "QC Concrete Resurfacer (micro-topping overlay)",
    ],
  },
  {
    title: "Images by Product Type",
    items: [
      "Integral Colors",
      "Hardeners & Releases",
      "Stains & Dyes",
      "Overlayments",
      "Sealers",
      "Imprinted or Textured",
      "Other Special Method",
    ],
  },
  {
    title: "Images by Installation Type",
    items: [
      "Interior Floor",
      "Non-Floor Surface",
      "Driveway",
      "Entry",
      "Walkway",
      "Patio",
      "Pool Deck",
      "Residential Only",
      "Commercial Only",
      "Retail Only",
      "Municipal",
      "Sports Complex",
      "Restaurant Only",
    ],
  },
];

export default function GalleryPage() {
  return (
    <div className="site">
      <SiteHeader />

      <main id="content">
        <section className="hero page-hero">
          <div className="container">
            <p className="eyebrow">Gallery</p>
            <h1 className="hero-title">Project Inspiration Library</h1>
            <p className="lead">
              Explore project inspiration by product, system, or installation
              type. Contact QC Construction Products to share or request
              additional project imagery.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="grid three">
              {galleryGroups.map((group) => (
                <article className="card" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul className="card-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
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
