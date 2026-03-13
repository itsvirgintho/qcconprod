import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "Contacts | QC Construction Products",
  description:
    "Regional contact information for QC Construction Products offices and management teams.",
};

const contacts = [
  {
    region: "Mexico",
    office: "QC Construction Products Mexico, L.L.C.",
    detail: "Regional Management Office and Regional Manufacturing Facility",
    address: [
      "Av. Centro Industrial 27",
      "San Francisco Chilpan",
      "Tultitlan, Edo de Mexico 54940",
    ],
    phone: "52 (55) 53 80 54 38",
    fax: "52 (55) 53 80 62 26",
    emails: ["info@bomanite.net"],
    website: "https://www.bomanitecentro.com/",
  },
  {
    region: "Canada",
    office: "QC Construction Products Canada",
    detail: "Headquartered in Concord, Ontario - Coverage Area: Eastern Canada",
    address: [
      "8111 Jane St., Suite #6",
      "Concord, Ontario L4K 4L7",
      "Canada",
    ],
    phone: "(905) 760-0566",
    fax: "(905) 660-0258",
    emails: ["info@qccanada.ca"],
    website: "https://www.qccanada.ca/",
  },
  {
    region: "Serbia",
    office: "QC Construction Products Ceris Engineering",
    detail: "In-Country Management Office - Serbia",
    address: [
      "Bulevar kneza Aleksandra Karadjordjevica 15",
      "Belgrade, Serbia 11000",
    ],
    phone: "+381 11 2668-540",
    mobile: ["+381 64 6409191", "+381 65 202 3344"],
    fax: null,
    emails: ["bomanite@eunet.co.yu", "bomanite@sezampro.co.yu"],
    website: "http://www.bomanite.co.yu",
    contacts: ["Aleksandar Bomestar", "Bogojevic Zarko", "Miljenovic Biljana"],
  },
];

export default function ContactsPage() {
  return (
    <div className="site">
      <SiteHeader />

      <main id="content">
        <section className="hero page-hero">
          <div className="container">
            <p className="eyebrow">Contacts</p>
            <h1 className="hero-title">Regional QC Construction Products Teams</h1>
            <p className="lead">
              Connect with QC Construction Products offices for regional support,
              product guidance, and distribution coordination.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="grid three">
              {contacts.map((contact) => (
                <article className="card" key={contact.region}>
                  <p className="eyebrow">{contact.region}</p>
                  <h3>{contact.office}</h3>
                  <p className="muted">{contact.detail}</p>
                  <p>
                    {contact.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                  <p>
                    <strong>Phone:</strong> {contact.phone}
                    {contact.mobile ? (
                      <>
                        <br />
                        <strong>Mobile:</strong> {contact.mobile.join(", ")}
                      </>
                    ) : null}
                    {contact.fax ? (
                      <>
                        <br />
                        <strong>Fax:</strong> {contact.fax}
                      </>
                    ) : null}
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    {contact.emails.map((email, index) => (
                      <span key={email}>
                        <a href={`mailto:${email}`}>{email}</a>
                        {index < contact.emails.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                  <p>
                    <strong>Website:</strong>{" "}
                    <a href={contact.website} target="_blank" rel="noreferrer">
                      {contact.website}
                    </a>
                  </p>
                  {contact.contacts ? (
                    <p>
                      <strong>Contacts:</strong> {contact.contacts.join(", ")}
                    </p>
                  ) : null}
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
