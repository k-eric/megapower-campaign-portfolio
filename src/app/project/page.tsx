
import Link from "next/link";

const pillars = [
  {
    number: "01",
    title: "PRODUCT",
    description:
      "Presenting solar technology and products through purposeful visual storytelling.",
  },
  {
    number: "02",
    title: "VALUE",
    description:
      "Connecting solar solutions to real household and business energy costs.",
  },
  {
    number: "03",
    title: "EDUCATION",
    description:
      "Simplifying renewable energy concepts through engaging, accessible visual explanations.",
  },
  {
    number: "04",
    title: "TRUST",
    description:
      "Using genuine products, projects and installations to reinforce brand credibility.",
  },
];

const contributions = [
  "Content strategy",
  "Creative concept development",
  "Storyboarding & scene planning",
  "On-screen copywriting",
  "Visual direction",
  "Video editing",
];

export default function ProjectPage() {
  return (
    <main className="campaign-page">
      <nav className="navbar">
        <Link href="/" className="brand">
          MEGAPOWER
          <span>CAMPAIGN PORTFOLIO</span>
        </Link>

        <div className="nav-links">
          <Link href="/project">PROJECT</Link>
          <Link href="/work">SELECTED WORK</Link>
          <Link href="/process">PROCESS</Link>
        </div>
      </nav>

      <section className="campaign-hero">
        <div className="campaign-hero-inner">
          <div className="campaign-label">
            CASE STUDY / 2026
          </div>

          <h1>
            ENERGY IS
            <br />
            TECHNICAL.
            <br />
            <span>THE STORY</span>
            <br />
            SHOULDN&apos;T BE.
          </h1>

          <div className="campaign-hero-bottom">
            <p>
              A video-first campaign turning solar technology
              into stories people understand, connect with
              and remember.
            </p>

            <span>KENYA / EAST AFRICA</span>
          </div>
        </div>
      </section>

      <section className="campaign-introduction section-padding">
        <div className="section-label">
          01 / THE CHALLENGE
        </div>

        <div className="campaign-intro-grid">
          <h2>
            Making solar
            <br />
            <span className="muted">make sense.</span>
          </h2>

          <div className="campaign-intro-copy">
            <p className="lead">
              Solar energy is full of technical specifications,
              products and possibilities. But customers don't
              simply buy technology — they need to understand
              what it means for their homes, businesses and
              everyday lives.
            </p>

            <p>
              The campaign was designed to bridge that gap.
              Through a series of short-form videos, complex
              energy solutions were translated into accessible,
              engaging and purposeful visual stories.
            </p>

            <p>
              Each video had a defined objective, audience
              and creative direction, contributing to a larger
              connected brand narrative.
            </p>
          </div>
        </div>
      </section>

      <section className="campaign-strategy section-padding">
        <div className="section-label">
          02 / STRATEGIC DIRECTION
        </div>

        <div className="campaign-strategy-heading">
          <h2>
            DIFFERENT
            <br />
            AUDIENCES.
            <br />
            <span className="muted">ONE PURPOSE.</span>
          </h2>

          <p>
            The campaign explored different motivations
            behind solar adoption — from discovery and
            education to investment, product consideration
            and trust.
          </p>
        </div>

        <div className="campaign-pillars">
          {pillars.map((pillar) => (
            <article className="campaign-pillar" key={pillar.number}>
              <span className="pillar-number">
                {pillar.number}
              </span>

              <div className="pillar-content">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>

              <span className="pillar-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="campaign-execution section-padding">
        <div className="section-label">
          03 / CREATIVE EXECUTION
        </div>

        <h2>
          STRATEGY
          <br />
          <span className="muted">BECOMES STORY.</span>
        </h2>

        <p className="execution-description">
          Each film was developed as its own creative piece
          while remaining connected to the campaign's wider
          direction. Product visuals, project footage,
          typography, messaging, music and editing worked
          together to communicate a clear idea.
        </p>

        <div className="execution-grid">
          <div className="execution-card">
            <span>01 /</span>
            <h3>REAL VISUALS</h3>
            <p>
              Product imagery, genuine installations and
              relevant footage form the visual foundation.
            </p>
          </div>

          <div className="execution-card">
            <span>02 /</span>
            <h3>STORY-LED EDITING</h3>
            <p>
              Every sequence is arranged around the
              message, pacing and purpose of the film.
            </p>
          </div>

          <div className="execution-card">
            <span>03 /</span>
            <h3>ON-SCREEN MESSAGING</h3>
            <p>
              Written messaging helps communicate the
              story clearly without relying on voice-over.
            </p>
          </div>

          <div className="execution-card">
            <span>04 /</span>
            <h3>VISUAL CONSISTENCY</h3>
            <p>
              A connected visual approach brings the
              individual videos together as one campaign.
            </p>
          </div>
        </div>
      </section>

      <section className="campaign-role section-padding">
        <div className="section-label">
          04 / MY ROLE
        </div>

        <div className="campaign-role-grid">
          <h2>
            FROM
            <br />
            <span className="muted">IDEA TO</span>
            <br />
            EXECUTION.
          </h2>

          <div className="campaign-role-content">
            <p className="lead">
              Involved across the creative process — from
              defining what each video needed to communicate
              to developing, editing and assembling the final
              campaign films.
            </p>

            <div className="campaign-contributions">
              {contributions.map((item, index) => (
                <div className="campaign-contribution" key={item}>
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{item}</p>
                  <span className="contribution-arrow">↗</span>
                </div>
              ))}
            </div>

            <div className="campaign-tools">
              <span>TOOLS & WORKFLOW</span>

              <div className="campaign-tool-tags">
                <span>CANVA PRO</span>
                <span>AI-ASSISTED CREATIVE</span>
                <span>VIDEO EDITING</span>
                <span>VISUAL STORYTELLING</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="campaign-outcome">
        <div className="campaign-outcome-inner">
          <div className="section-label">
            05 / THE WORK
          </div>

          <h2>
            ONE CAMPAIGN.
            <br />
            <span className="muted">MANY STORIES.</span>
          </h2>

          <p>
            Explore the individual films, concepts and
            creative decisions behind the campaign.
          </p>

          <Link href="/work" className="button-primary">
            EXPLORE SELECTED WORK <span>↗</span>
          </Link>
        </div>
      </section>

      <footer className="footer">
        <Link href="/" className="brand">
          MEGAPOWER
          <span>CAMPAIGN PORTFOLIO</span>
        </Link>

        <span>CREATED BY ERIC KWENDO</span>

        <Link href="/work">EXPLORE THE FILMS ↗</Link>
      </footer>
    </main>
  );
}
