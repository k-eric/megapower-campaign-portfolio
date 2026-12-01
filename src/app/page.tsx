"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/data/projects";

const capabilities = [
  "Content strategy",
  "Creative concept development",
  "Storyboarding & scene planning",
  "On-screen copywriting",
  "Visual direction",
  "Video editing",
];

export default function Page() {
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="brand">
          <Image
  src="/images/eric-profile.jpg"
  alt="Eric Kwendo"
  width={38}
  height={38}
  className="brand-mark"
/>
          <span className="brand-text">
            MEGAPOWER
            <small>CAMPAIGN CASE STUDY</small>
          </span>
        </a>

        <div className="nav-links">
          <a href="#project">PROJECT</a>
          <a href="#work">SELECTED WORK</a>
          <a href="#process">PROCESS</a>
        </div>

        <a href="#contact" className="nav-contact">
          LET&apos;S CONNECT <span>↗</span>
        </a>
      </nav>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="yellow-dot" />
            CREATIVE CAMPAIGN / 2026
          </div>

          <div className="hero-main-layout">
            <div className="hero-text-column">
              <h1>
                POWERING THE
                <br />
                FUTURE<span className="accent">.</span>
              </h1>

              <h2>ONE STORY AT A TIME.</h2>

              <p className="hero-description">
                A video-first campaign turning solar technology into stories
                people understand, connect with and remember.
              </p>

              <div className="hero-actions">
                <a href="#work" className="button-primary">
                  EXPLORE THE WORK <span>↓</span>
                </a>
                <a href="#project" className="button-text">
                  ABOUT THE PROJECT <span>↗</span>
                </a>
              </div>
            </div>

            <div className="hero-portrait-wrap">
  <div className="hero-portrait-frame">
    <Image
      src="/images/eric-profile.jpg"
      alt="Eric Kwendo"
      fill
      priority
      sizes="(max-width: 600px) 340px, 520px"
      className="hero-profile"
    />
  </div>
  <span className="portrait-caption">
    CREATIVE DIRECTION / 2026
  </span>
</div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>MEGAPOWER CONTRACTING & ENERGY SOLUTIONS</span>
          <span>KENYA / EAST AFRICA</span>
          <span>01 — 06</span>
        </div>
      </section>

      <section className="intro-section section-padding" id="project">
        <div className="section-label">
          <span>01</span> / THE PROJECT
        </div>

        <div className="intro-grid">
          <h2>
            Energy is technical.
            <br />
            <span className="muted">The story shouldn't be.</span>
          </h2>

          <div className="intro-copy">
            <p className="lead">
              A content campaign designed to make solar energy more
              accessible, more compelling and more meaningful to everyday
              customers.
            </p>

            <p>
              Working across product promotion, customer value, project
              showcases and renewable energy education, the campaign
              transforms complex energy solutions into engaging visual
              stories.
            </p>

            <p>
              Every video was approached with a specific objective,
              audience and creative direction — combining real project
              footage, product imagery, carefully written messaging and
              cinematic editing.
            </p>
          </div>
        </div>

        <div className="stats-row">
  <div className="stat">
    <span className="stat-number">06</span>
    <span className="stat-label">FEATURED FILMS</span>
  </div>

  <div className="stat">
    <span className="stat-number">04</span>
    <span className="stat-label">CONTENT PILLARS</span>
  </div>

  <div className="stat">
    <span className="stat-number">01</span>
    <span className="stat-label">CAMPAIGN</span>
  </div>

  <div className="stat">
    <span className="stat-number">END–END</span>
    <span className="stat-label">CREATIVE PROCESS</span>
  </div>
</div>
      </section>

      <section className="work-section section-padding" id="work">
        <div className="section-label">
          <span>02</span> / SELECTED WORK
        </div>

        <div className="work-heading">
          <h2>
            STORIES IN
            <br />
            <span className="muted">MOTION.</span>
          </h2>

          <p>
            Six videos. Multiple objectives.
            <br />
            One connected brand narrative.
          </p>
        </div>

        
<div className="project-grid">
  {projects.map((project, index) => (
    <Link
      href={`/work/${project.number}`}
      className={`project-card ${index === 0 ? "project-featured" : ""}`}
      key={project.number}
    >
      <div className="project-image">
        <img src={project.image} alt={project.title} />

        <div className="poster-overlay" />

        <div className="poster-top">
          <span>MEGAPOWER / FILM</span>
          <span>{project.number}</span>
        </div>

        <div className="poster-center">
          <span className="play-button">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M8 5.5L18 12L8 18.5V5.5Z"
                fill="currentColor"
              />
            </svg>
          </span>
        </div>

        <div className="poster-bottom">
          <span>{project.tag}</span>
          <span>CAMPAIGN FILM / {project.number}</span>
        </div>
      </div>

      <div className="project-info">
        <div className="project-category">
          {project.category}
        </div>

        <div className="project-title-row">
          <h3>{project.title}</h3>
          <span className="project-arrow">↗</span>
        </div>

        <p>{project.description}</p>
      </div>
    </Link>
  ))}
</div>
      </section>

      <section className="strategy-section section-padding">
        <div className="section-label">
          <span>03</span> / CREATIVE STRATEGY
        </div>

        <h2 className="strategy-heading">
          DIFFERENT STORIES.
          <br />
          <span className="muted">ONE PURPOSE.</span>
        </h2>

        <p className="strategy-description">
          The campaign was developed around different audience needs —
          from people discovering solar for the first time to customers
          actively considering an investment.
        </p>

        <div className="strategy-grid">
          <div className="strategy-card">
            <span>01 /</span>
            <h3>PRODUCT</h3>
            <p>
              Presenting solar technology and products through
              purposeful visual storytelling.
            </p>
          </div>

          <div className="strategy-card">
            <span>02 /</span>
            <h3>VALUE</h3>
            <p>
              Connecting solar solutions to real household and
              business energy costs.
            </p>
          </div>

          <div className="strategy-card">
            <span>03 /</span>
            <h3>EDUCATION</h3>
            <p>
              Simplifying renewable energy concepts through
              engaging, accessible visual explanations.
            </p>
          </div>

          <div className="strategy-card">
            <span>04 /</span>
            <h3>TRUST</h3>
            <p>
              Using genuine products, projects and installations
              to reinforce brand credibility.
            </p>
          </div>
        </div>
      </section>

      <section className="process-section section-padding" id="process">
        <div className="section-label">
          <span>04</span> / THE PROCESS
        </div>

        <h2>
          FROM STRATEGY
          <br />
          <span className="muted">TO SCREEN.</span>
        </h2>

        <div className="process-list">
          {[
            ["01", "STRATEGY", "Define objectives, audiences and content pillars."],
            ["02", "CONCEPT", "Develop the creative idea and narrative for each video."],
            ["03", "STORYBOARD", "Break the idea into scenes, visuals and on-screen messaging."],
            ["04", "PRODUCTION", "Source footage, product images and supporting visual assets."],
            ["05", "EDITING", "Assemble footage, typography, transitions, music and pacing."],
          ].map(([number, title, description]) => (
            <div className="process-item" key={number}>
              <span className="process-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="process-plus">+</span>
            </div>
          ))}
        </div>
      </section>

      <section className="role-section section-padding">
        <div className="section-label">
          <span>05</span> / MY CONTRIBUTION
        </div>

        <div className="role-grid">
          <h2>
            IDEAS INTO
            <br />
            <span className="muted">EXECUTION.</span>
          </h2>

          <div className="role-content">
            <p className="lead">
              Taking the campaign from its initial direction through
              creative development and video execution.
            </p>

            <div className="capability-list">
              {capabilities.map((capability, index) => (
                <div className="capability" key={capability}>
                  <span>0{index + 1}</span>
                  {capability}
                  <span className="capability-arrow">↗</span>
                </div>
              ))}
            </div>

            <div className="tools">
              <span>TOOLS & WORKFLOW</span>
              <div className="tool-tags">
                <span>CANVA PRO</span>
                <span>AI-ASSISTED CREATIVE</span>
                <span>VIDEO EDITING</span>
                <span>VISUAL STORYTELLING</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="closing-section" id="contact">
        <div className="closing-image" />
        <div className="closing-overlay" />

        <div className="closing-content">
          <div className="eyebrow">
            CREATIVE WORK / CONTENT / STORYTELLING
          </div>

          <h2>
            GOOD STORIES
            <br />
            <span className="accent">MOVE PEOPLE.</span>
          </h2>

          <p>
            This campaign is one example of what happens when strategy,
            creativity and execution work together.
          </p>

          <a href="mailto:YOUR_EMAIL_HERE" className="button-primary">
            LET&apos;S CREATE SOMETHING <span>↗</span>
          </a>
        </div>
      </section>

      <footer className="footer">
        <a href="#" className="brand">
          <Image
  src="/images/eric-profile.jpg"
  alt="Eric Kwendo"
  width={38}
  height={38}
  className="brand-mark"
/>
          <span className="brand-text">
            CAMPAIGN PORTFOLIO
            <small>CREATIVE CASE STUDY</small>
          </span>
        </a>

        <span>CREATED BY ERIC KWENDO</span>

        <a href="#top">BACK TO TOP ↑</a>
      </footer>

    </main>
  );
}
