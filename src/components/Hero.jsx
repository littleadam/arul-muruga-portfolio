import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import { certifications, profile } from "../data";
import CvDownload from "./CvDownload";

const atAGlance = [
  ["Tenure", "18 years in engineering"],
  ["Credential", "PMP® certified · PMI, valid to Dec 2027"],
  ["At HCL", "Since 2010"],
  ["Current work", "4 concurrent delivery workstreams"],
  ["AI program", "65+ engineers · 8 teams"],
  ["Secured Linux", "8 engineers · 4 tech leads"],
  ["24x7 support", "6 engineers · 4 tech leads"],
  ["Resource demand", "51 technical leads · interviews"],
  ["Client interface", "Cisco ODC · end-customer escalations"],
  ["Governance", "EU AI Act · ISO/IEC 42001 · PCI audits"],
  ["Relocation", "Willing to move to the job location"],
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <MapPin size={13} strokeWidth={1.7} aria-hidden="true" />
            {profile.location}
          </p>

          <h1 className="hero-title">
            {profile.name.split(" ")[0]}&nbsp;
            <span>{profile.name.split(" ").slice(1).join(" ")}</span>
          </h1>

          <p className="hero-pmp">
            <BadgeCheck size={17} strokeWidth={2} aria-hidden="true" />
            <span>
              <strong>PMP®</strong> Certified · Project Management Professional
            </span>
          </p>

          <p className="hero-role">
            Senior Engineering &amp; Delivery Leader <span aria-hidden="true">/</span>
            Technical Program Manager <span aria-hidden="true">/</span> Group
            Technical Architect
          </p>

          <p className="hero-lede">
            18 years in senior engineering management and delivery — from systems
            architecture (Linux, TCP/IP, C/C++, Python) to leading large programs across eight teams.
            I have delivered a successful AI transformation program with measurable outcomes and
            governance built in (EU AI Act, ISO/IEC 42001), alongside client-facing delivery ownership.
          </p>

          <div className="hero-actions">
            <a href="#experience" className="btn btn-primary">
              View experience
              <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
            </a>
            <CvDownload />
          </div>

          <div className="hero-credentials">
            <span className="label">Certifications</span>
            <ul>
              {certifications.map((item) => (
                <li key={item.name}>{item.name}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Current position">
          <div className="panel-head">
            <span className="label">Currently</span>
            <span className="panel-year">Chennai, IN</span>
          </div>

          <h2 className="panel-title">
            Senior Engineering & Delivery Leader | Technical Program Manager | Group Technical Architect
          </h2>
          <p className="panel-org">
            HCL Technologies · Cisco Offshore Development Center
          </p>

          <dl className="fact-list">
            {atAGlance.map(([label, value]) => (
              <div className="fact-row" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <a className="text-link panel-link" href="#experience">
            Full experience
            <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </aside>
      </div>
    </section>
  );
}
