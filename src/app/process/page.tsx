
import Link from "next/link";

const stages = [
  {
    number: "01",
    title: "STRATEGY",
    subtitle: "Start with the why.",
    description:
      "Every campaign begins with understanding the business objective, audience and communication challenge. Before creating anything, I establish what the content needs to achieve and what the audience needs to understand.",
    details: [
      "Campaign objectives",
      "Audience understanding",
      "Content pillars",
      "Communication direction",
    ],
    output: "A clear creative and content direction.",
  },
  {
    number: "02",
    title: "CONCEPT",
    subtitle: "Find the story.",
    description:
      "The strategy becomes a creative idea. I develop the central message, narrative direction and visual approach that give each video a purpose and make the campaign feel connected.",
    details: [
      "Creative ideation",
      "Core messaging",
      "Visual references",
      "Narrative development",
    ],
    output: "A defined concept for each campaign video.",
  },
  {
    number: "03",
    title: "STORYBOARD",
    subtitle: "Plan every frame.",
    description:
      "I break each concept into a sequence of scenes. This establishes what viewers see, what appears on screen and how each shot contributes to the overall message.",
    details: [
      "Scene breakdown",
      "Shot planning",
      "On-screen copy",
      "Visual asset selection",
    ],
    output: "A practical visual and scene-by-scene plan.",
  },
  {
    number: "04",
    title: "PRODUCTION",
    subtitle: "Bring the idea to life.",
    description:
      "The creative direction is translated into visual material using product footage, real installations, demonstrations, project imagery and carefully selected supporting visuals.",
    details: [
      "Product visuals",
      "Installation footage",
      "Demonstrations",
      "Supporting imagery",
    ],
    output: "The visual material needed to tell the story.",
  },
  {
    number: "05",
    title: "EDITING",
    subtitle: "Make everything connect.",
    description:
      "The final stage brings the material together. I refine the sequence, pacing, typography, music and transitions to create a cohesive video that communicates clearly.",
    details: [
      "Video assembly",
      "On-screen typography",
      "Music and pacing",
      "Final refinements",
    ],
    output: "A finished campaign video ready for publishing.",
  },
];

export default function ProcessPage() {
  return (
    <main className="process-page">
      <nav className="navbar">
        <Link href="/" className="brand">
          MEGAPOWER
          <span>CAMPAIGN PORTFOLIO</span>
        </Link>

        <div className="nav-links">
          <Link href="/project">PROJECT</Link>
          <Link href="/work">SELECTED WORK</Link>
          <Link href="/process" className="active">PROCESS</Link>
        </div>
      </nav>

      <section className="process-hero">
        <div className="process-hero-inner">
          <div className="section-label">
            CREATIVE METHODOLOGY / 2026
          </div>

          <h1>
            FROM
            <br />
            <span>THOUGHT</span>
            <br />
            TO FRAME.
          </h1>

          <div className="process-hero-bottom">
            <p>
              A structured creative process that transforms
              campaign objectives into purposeful visual
              stories.
            </p>

            <span>01 — 05 / THE WORKFLOW</span>
          </div>
        </div>
      </section>

      <section className="process-intro section-padding">
        <div className="section-label">THE APPROACH</div>

        <div className="process-intro-grid">
          <h2>
            Creativity needs
            <br />
            <span className="muted">direction.</span>
          </h2>

          <p>
            Strong creative work is not just about making
            something look good. It is about understanding
            the message, developing the right idea and
            executing it with intention. Each stage builds
            on the previous one, ensuring that the final
            content has a clear reason to exist.
          </p>
        </div>
      </section>

      <section className="process-stages section-padding">
        <div className="process-section-heading">
          <div className="section-label">THE FIVE STAGES</div>
          <p>One connected process. Five purposeful stages.</p>
        </div>

        <div className="process-timeline">
          {stages.map((stage, index) => (
            <article className="process-stage" key={stage.number}>
              <div className="process-stage-number">
                {stage.number}
              </div>

              <div className="process-stage-main">
                <div className="process-stage-topline">
                  <span>STAGE {stage.number}</span>
                  <span>0{index + 1} / 05</span>
                </div>

                <h2>{stage.title}</h2>
                <h3>{stage.subtitle}</h3>

                <p className="process-stage-description">
                  {stage.description}
                </p>

                <div className="process-stage-details">
                  {stage.details.map((detail) => (
                    <span key={detail}>{detail}</span>
                  ))}
                </div>

                <div className="process-stage-output">
                  <span>THE OUTPUT</span>
                  <p>{stage.output}</p>
                </div>
              </div>

              <div className="process-stage-index">
                {stage.number}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process-principle section-padding">
        <div className="section-label">THE PRINCIPLE</div>

        <h2>
          Every frame
          <br />
          <span>has a purpose.</span>
        </h2>

        <p>
          The objective is not simply to produce more content.
          It is to create communication that is clear,
          considered and connected to the bigger picture.
        </p>
      </section>

      <section className="process-next section-padding">
        <div>
          <div className="section-label">EXPLORE THE WORK</div>
          <h2>
            See the process
            <br />
            <span className="muted">in action.</span>
          </h2>
        </div>

        <Link href="/work" className="process-next-link">
          EXPLORE SELECTED WORK <span>↗</span>
        </Link>
      </section>

      <footer className="process-footer">
        <Link href="/">MEGAPOWER / CAMPAIGN PORTFOLIO</Link>
        <span>CREATIVE STRATEGY & VIDEO / 2026</span>
        <Link href="/">BACK TO HOME ↑</Link>
      </footer>
    </main>
  );
}
