import Link from "next/link";
import { projects } from "@/data/projects";

export default function WorkPage() {
  return (
    <main className="section-padding">
      <Link href="/">← HOME</Link>

      <h1>SELECTED WORK</h1>

      <div className="project-grid">
        {projects.map((project) => (
          <Link
            key={project.number}
            href={`/work/${project.number}`}
            className="project-card"
          >
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}