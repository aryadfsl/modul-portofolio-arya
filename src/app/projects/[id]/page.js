import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../data";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return {
      title: "Project Tidak Ditemukan",
    };
  }

  return {
    title: `${project.title} | Arya Dev`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  return (
    <main className="portfolio-shell">
      <div className="noise" />
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />

      <section className="section project-detail-page">
        <Link className="secondary-button back-button" href="/#projects">
          Kembali ke Project
        </Link>

        <div className="project-detail-hero">
          <div>
            <p className="eyebrow">{project.type}</p>
            <h1>{project.title}</h1>
            <p className="hero-text">{project.fullDescription}</p>
            <div className="project-meta">
              <span>{project.category}</span>
              <span>{project.year}</span>
            </div>
            <div className="detail-actions">
              <a className="primary-button" href={project.liveDemo} target="_blank" rel="noreferrer">
                Live Demo
              </a>
              <a className="secondary-button" href={project.github} target="_blank" rel="noreferrer">
                Lihat di GitHub
              </a>
            </div>
          </div>

          <div className="detail-preview" style={{ background: project.accent }}>
            <div className="browser-bar">
              <span />
              <span />
              <span />
            </div>
            <div className="mock-lines">
              <i />
              <i />
              <i />
            </div>
            <div className="mock-chart">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>

        <section className="detail-section">
          <p className="eyebrow">Gallery</p>
          <div className="gallery-grid">
            {project.gallery.map((item, index) => (
              <article className="gallery-card" key={item}>
                <div style={{ background: project.accent }}>
                  <span>0{index + 1}</span>
                </div>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="detail-section detail-split">
          <div>
            <p className="eyebrow">Deskripsi Lengkap</p>
            <h2>Masalah, solusi, dan hasil desain.</h2>
            <p>
              {project.fullDescription} Pendekatan desain dibuat dari riset ringan,
              penyusunan flow, eksplorasi wireframe, sampai prototype yang bisa
              diuji. Detail visual dijaga agar user dapat membaca informasi tanpa
              kebingungan dan tetap merasa alurnya natural.
            </p>
          </div>
          <div>
            <p className="eyebrow">Tech Stack</p>
            <div className="stack-list detail-stack">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
