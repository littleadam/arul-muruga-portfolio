import { about, availability, certifications, profile, profileSummary } from "../data";
import Reveal from "./Reveal";

const mandate = [
  ["Current work", "4 concurrent delivery workstreams"],
  ["AI program", "65+ engineers · 8 teams"],
  ["Secured Linux", "8 engineers · 4 tech leads · 7/7 CSAT"],
  ["24x7 support", "6 engineers · 4 tech leads · 7/7 CSAT"],
  ["Resource demand", "51 technical leads · technical interviews"],
  ["Client interface", "Cisco ODC · end-customer escalations"],
  ["Governance", "EU AI Act · ISO/IEC 42001 · monthly PCI audits"],
  ["Based", `${availability.base} · open to relocation`],
  ["Languages", "English · Tamil · German (A1, certification in progress)"],
];

export default function Profile() {
  return (
    <section id="profile" className="section profile">
      <div className="container profile-grid">
        <Reveal className="profile-copy">
          <p className="eyebrow">02 — Profile</p>
          <h2 className="section-title">
            Engineering grounding,
            <br />
            translated into <em>delivery.</em>
          </h2>

          <blockquote className="profile-quote">
            <p>{about}</p>
          </blockquote>

          <div className="profile-body">
            <p>{profileSummary.program}</p>

            <div className="summary-block">
              <h3>What I own</h3>
              <ul className="summary-list">
                {profileSummary.owns.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="summary-block">
              <h3>Technical depth</h3>
              <p>{profileSummary.technical}</p>
            </div>

            <div className="summary-block">
              <h3>Looking for</h3>
              <p>{profileSummary.lookingFor}</p>
            </div>

            <p className="summary-portfolio">
              Portfolio:{" "}
              <a href={profile.website} target="_blank" rel="noreferrer">
                {profile.websiteDisplay}
              </a>
            </p>
          </div>

          <div className="profile-signoff">
            <span className="label">Credentials</span>
            <ul className="cert-list">
              {certifications.map((item) => (
                <li key={item.name}>
                  <span className="cert-dot" aria-hidden="true" />
                  <span className="cert-name">{item.name}</span>
                  {item.expiry && (
                    <span className="cert-expiry">Valid to {item.expiry}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="mandate-wrap" delay={120}>
          <aside className="mandate" aria-label="Current mandate">
            <div className="mandate-top">
              <span className="micro">Current mandate</span>
              <span className="mandate-index">2026</span>
            </div>
            <h3 className="mandate-title">
              Four concurrent delivery workstreams, from an AI adoption program
              across 65+ engineers to customer-facing support.
            </h3>

            <dl className="mandate-list">
              {mandate.map(([label, value]) => (
                <div key={label} className="mandate-row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mandate-quote">
              <span aria-hidden="true">&ldquo;</span>
              Architecture, delivery and governance — owned end to end.
            </p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
