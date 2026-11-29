import { about, availability, certifications, profile, profileSummary } from "../data";
import Reveal from "./Reveal";

const mandate = [
  ["Programs", "3 concurrent engineering programs"],
  ["Organization", "65 engineers · 8 teams"],
  ["Direct leadership", "7 Technical Leads · 15+ engineers"],
  ["Client interface", "Cisco ODC · end-customer escalations"],
  ["Focus", "AI-native delivery · technical architecture"],
  ["Governance", "EU AI Act · ISO/IEC 42001"],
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
            Engineering depth,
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
              Three concurrent engineering programs across a 65-engineer
              organization.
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
