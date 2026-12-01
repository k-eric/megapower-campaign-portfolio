
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type Props = {
  params: Promise<{
    number: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    number: project.number,
  }));
}

export default async function ProjectPage({ params }: Props) {
  const { number } = await params;

  const project = projects.find(
    (item) => item.number === number
  );

  if (!project) {
    notFound();
  }

  const caseStudy = project.caseStudy;

  return (
    <main className="case-study-page">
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

      <section className="case-study-hero section-padding">
        <Link href="/work" className="back-link">
          ← BACK TO SELECTED WORK
        </Link>

        <div className="case-study-heading">
  <div className="case-study-heading-meta">
    <span className="case-study-number">FILM {project.number}</span>
    <span className="case-study-category">{project.category}</span>
  </div>

  <h1>{project.title}</h1>

  <p className="case-study-description">
    {project.description}
  </p>
</div>

        <div className="case-study-video">
  <div className="video-topline">
    <span>CAMPAIGN FILM</span>
    <span>MEGAPOWER / {project.number}</span>
  </div>

  <div className="video-frame">
    <video
      controls
      preload="metadata"
      poster={project.image}
    >
      <source src={project.video} type="video/mp4" />
      Your browser does not support video playback.
    </video>
  </div>

  <div className="video-bottomline">
    <span>CREATIVE DIRECTION & POST-PRODUCTION</span>
    <span>2026</span>
  </div>
</div>
      </section>

      <section className="case-study-overview section-padding">
        <div className="section-label">
          PROJECT OVERVIEW
        </div>

        <div className="case-study-columns">
          <div>
            <h2>THE OBJECTIVE</h2>
            <p>{project.objective}</p>
          </div>

          <div>
            <h2>THE APPROACH</h2>
            <p>{project.approach}</p>
          </div>
        </div>
      </section>

      {caseStudy && (
        <>
          <section className="case-study-concept section-padding">
            <div className="section-label">
              CREATIVE DIRECTION
            </div>

            <h2>THE CONCEPT</h2>
            <p>{caseStudy.concept}</p>
          </section>

          <section className="case-study-scenes section-padding">
            <div className="section-label">
              FILM BREAKDOWN
            </div>

            <h2>THE STORY, SCENE BY SCENE.</h2>

            <div className="scene-list">
              {caseStudy.scenes.map((scene, index) => (
                <div className="scene-item" key={scene.title}>
                  <span className="scene-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3>{scene.title}</h3>
                    <p>{scene.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-assets section-padding">
            <div className="section-label">
              VISUAL DIRECTION
            </div>

            <h2>VISUAL ASSETS</h2>

            <div className="asset-list">
              {caseStudy.visualAssets.map((asset, index) => (
                <div className="asset-item" key={asset}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{asset}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-production section-padding">
            <div className="section-label">
              PRODUCTION
            </div>

            <h2>HOW IT CAME TOGETHER.</h2>
            <p>{caseStudy.production}</p>
          </section>

          <section className="case-study-contribution section-padding">
            <div className="section-label">
              MY ROLE
            </div>

            <h2>CREATIVE CONTRIBUTION</h2>

            <div className="contribution-list">
              {caseStudy.contribution.map((item, index) => (
                <div key={item} className="contribution-item">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <section className="case-study-navigation section-padding">
        <Link href="/work">
          ← EXPLORE MORE PROJECTS
        </Link>
      </section>

      <footer className="footer">
        <span>CREATED BY ERIC KWENDO</span>
        <Link href="/">BACK TO HOME ↑</Link>
      </footer>
    </main>
  );
}
