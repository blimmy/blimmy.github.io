import {
  ArrowDown,
  ArrowUpRight,
  ArrowDownToLine,
  Asterisk,
  Github,
  Mail,
} from "lucide-react";
import { profile } from "@/data/profile";
import { achievements } from "@/data/achievements";
import { experience } from "@/data/experience";
import { visible } from "@/lib/content";
import Navigation from "@/components/Navigation";
import MotionSystem from "@/components/MotionSystem";
import Orb from "@/components/Orb";
import Certificates from "@/components/Certificates";
import ProjectGallery from "@/components/ProjectGallery";
import "./portfolio.css";
export default function Home() {
  const records = visible(achievements);
  const featured = records.find((a) => a.id === "tctt");
  return (
    <>
      <Navigation />
      <main id="main" className="profile-home">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-topline mono">
            <span>
              <i className="status-dot" /> PERSONAL PORTFOLIO / 2026
            </span>
            <span>{profile.location}</span>
          </div>
          <div className="hero-profile">
            <div className="hero-intro">
              <h1 className="hero-title" id="hero-title">
                <span className="hero-greeting">hi, my name is</span>{" "}
                <span className="hero-name">blimmy</span>
              </h1>
              <p className="hero-full-name">{profile.name}</p>
              <p className="hero-role">{profile.headline}</p>
              <p className="hero-summary">{profile.summary}</p>
              <div className="hero-actions">
                <a
                  className="pill-link primary-action"
                  href={profile.resume}
                  download
                >
                  Download resume <span className="resume-format">PNG</span>
                  <ArrowDownToLine size={17} />
                </a>
                <a className="pill-link" href="#experience">
                  View experience <ArrowDown size={17} />
                </a>
                <a className="hero-email" href={`mailto:${profile.email}`}>
                  <Mail size={17} />
                  {profile.email}
                </a>
              </div>
            </div>
            <div className="hero-bottom">
              <div className="hero-orb">
                <Orb />
              </div>
              <div className="hero-note">
                <Asterisk size={28} strokeWidth={1.25} />
                <span className="eyebrow">CAREER INTERESTS</span>
                <p>{profile.focus}</p>
              </div>
            </div>
          </div>
          <div className="hero-baseline mono">
            <span>
              {profile.education.degree} / {profile.education.graduation}
            </span>
            <a href="#experience">
              VIEW EXPERIENCE <ArrowDown size={14} />
            </a>
          </div>
        </section>
        <section className="experience section-pad" id="experience">
          <div className="section-heading">
            <div>
              <span className="eyebrow">02 / EXPERIENCE & LEADERSHIP</span>
              <h2>
                Experience &<br />
                <span className="serif">leadership.</span>
              </h2>
            </div>
            <p>
              Building useful tools.
              <br />
              Translating real needs.
              <br />
              Bringing people together.
            </p>
          </div>
          <div className="experience-list">
            {visible(experience).map((e, i) => (
              <article className="experience-row" key={e.id}>
                <div className="experience-date">
                  <span className="mono">{e.date}</span>
                  <span className="eyebrow">{e.category}</span>
                </div>
                <div>
                  <span className="mono experience-org">{e.organization}</span>
                  <h3>{e.role}</h3>
                  <ul>
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
                <span className="experience-counter mono">0{i + 1}</span>
              </article>
            ))}
          </div>
        </section>
        <section className="projects-section section-pad" id="projects">
          <ProjectGallery />
        </section>
        <section className="achievements section-pad" id="achievements">
          <div className="section-heading">
            <div>
              <span className="eyebrow">04 / COMPETITIONS & RECOGNITION</span>
              <h2>
                Competition
                <br />
                <span className="serif">achievements.</span>
              </h2>
            </div>
            <p>
              Challenges entered.
              <br />
              Lessons earned.
              <br />A few moments that matter.
            </p>
          </div>
          {featured && (
            <div className="achievement-feature">
              <div className="award-display">
                <span className="mono">
                  {featured.title.toUpperCase()} / {featured.year}
                </span>
                <div className="award-number">
                  {featured.displayRank ?? featured.placement}
                  <span>{featured.rankSuffix}</span>
                  <Asterisk className="award-star" strokeWidth={1} />
                </div>
                <span className="award-caption">
                  {featured.category.toUpperCase()}
                </span>
                <span className="mono award-sub">
                  {featured.placement.toUpperCase()} / {featured.year}
                </span>
              </div>
              <div className="award-info">
                <span className="eyebrow">FEATURED RECOGNITION</span>
                <h3>
                  {featured.title} {featured.year}
                </h3>
                <p>{featured.description}</p>
                {featured.proof ? (
                  <a className="text-link" href={featured.proof}>
                    View certificate / proof <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <span className="pending-label mono">
                    CERTIFICATE / PROOF PENDING
                  </span>
                )}
                {featured.url && (
                  <a
                    className="text-link"
                    href={featured.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Competition website <ArrowUpRight size={16} />
                  </a>
                )}
                <a href="#certificates" className="text-link">
                  Credentials archive <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          )}
          <div className="achievements-list">
            {records
              .filter((a) => a.id !== featured?.id)
              .map((a, i) => (
                <article
                  className={`achievement-row ${a.major ? "major" : ""}`}
                  key={a.id}
                >
                  <span className="achievement-year mono">
                    {a.year}
                    <span>/{String(i + 2).padStart(2, "0")}</span>
                  </span>
                  <div className="achievement-description">
                    <h3>{a.title}</h3>
                    <span className="mono">{a.category}</span>
                    <details>
                      <summary>
                        Record details <span>+</span>
                      </summary>
                      <p>{a.description}</p>
                      {a.proof ? (
                        <a href={a.proof}>View proof ↗</a>
                      ) : (
                        <p className="mono muted">
                          Proof / certificate pending.
                        </p>
                      )}
                      {a.url && (
                        <a href={a.url} target="_blank" rel="noreferrer">
                          Competition website ↗
                        </a>
                      )}
                    </details>
                  </div>
                  <span className="achievement-rank">{a.placement}</span>
                </article>
              ))}
          </div>
        </section>
        <section className="credentials section-pad" id="certificates">
          <div className="section-heading">
            <div>
              <span className="eyebrow">05 / TRAINING & CREDENTIALS</span>
              <h2>
                Certificates &<br />
                <span className="serif">training.</span>
              </h2>
            </div>
            <p>
              Training from my resume.
              <br />
              Original certificate images
              <br />
              will be added to the archive.
            </p>
          </div>
          <Certificates />
        </section>
        <section className="contact dark section-pad" id="contact">
          <div className="section-top mono">
            <span>06 / START A CONVERSATION</span>
            <span>END OF ARCHIVE. BEGINNING OF SOMETHING ELSE.</span>
          </div>
          <h2 className="contact-title">
            LET’S BUILD
            <br />
            SOMETHING<span className="pink">.</span>
            <ArrowUpRight aria-hidden="true" />
          </h2>
          <div className="contact-bottom">
            <div>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email}
                <ArrowUpRight />
              </a>
              <p>
                Cybersecurity. Systems. Better questions.
                <br />
                I’d love to hear what you’re working on.
              </p>
            </div>
            <div className="contact-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={18} />
                GitHub
                <ArrowUpRight size={18} />
              </a>
              {profile.linkedin ? (
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                  <ArrowUpRight size={18} />
                </a>
              ) : null}
              <a href={profile.resume} download>
                <ArrowDownToLine size={18} />
                Download resume
                <ArrowUpRight size={18} />
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={18} />
                Say hello
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <footer className="site-footer mono">
            <span>
              © {new Date().getFullYear()} BLIMMY / {profile.name}
            </span>
            <span className="pink">
              &gt; end_of_transmission<span className="terminal-caret">_</span>
            </span>
            <a href="#home">BACK TO TOP ↑</a>
          </footer>
        </section>
      </main>
      <MotionSystem />
    </>
  );
}
