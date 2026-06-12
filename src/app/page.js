"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { certificates, experiences, projects } from "./data";
import MusicPlayer from "./MusicPlayer";

const skills = [
  { name: "User Research", level: 86 },
  { name: "Wireframing", level: 90 },
  { name: "Prototyping", level: 88 },
  { name: "Figma", level: 92 },
  { name: "UI Design", level: 91 },
  { name: "UX Writing", level: 80 },
  { name: "Design System", level: 84 },
  { name: "Usability Test", level: 78 },
];

const designProcess = [
  {
    step: "01",
    title: "Discover",
    text: "Memahami kebutuhan user, masalah bisnis, dan konteks produk sebelum membuat visual.",
    output: "Interview, notes, dan daftar masalah utama.",
  },
  {
    step: "02",
    title: "Define",
    text: "Merangkum insight menjadi user flow, problem statement, dan prioritas fitur.",
    output: "User flow, scope, dan prioritas desain.",
  },
  {
    step: "03",
    title: "Design",
    text: "Membuat wireframe, visual UI, prototype, dan micro-interaction yang terasa natural.",
    output: "Wireframe, UI screen, dan prototype.",
  },
  {
    step: "04",
    title: "Validate",
    text: "Menguji desain, membaca feedback, lalu memperbaiki detail sampai pengalaman lebih mulus.",
    output: "Feedback, revisi, dan catatan improvement.",
  },
];

export default function Home() {
  const [projectQuery, setProjectQuery] = useState("");
  const [projectCategory, setProjectCategory] = useState("All");
  const [activeProcess, setActiveProcess] = useState(0);
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [contactMessage, setContactMessage] = useState("");

  const filteredProjects = useMemo(() => {
    const query = projectQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        projectCategory === "All" || project.category === projectCategory;
      const searchableText = [
        project.title,
        project.type,
        project.description,
        project.category,
        project.year,
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [projectCategory, projectQuery]);

  const projectCategories = useMemo(() => {
    const categories = [...new Set(projects.map((project) => project.category))];

    return [
      { name: "All", count: projects.length },
      ...categories.map((category) => ({
        name: category,
        count: projects.filter((project) => project.category === category).length,
      })),
    ];
  }, []);

  const featuredSkill = skills.reduce((highest, skill) =>
    skill.level > highest.level ? skill : highest
  );

  const handleContactSubmit = (event) => {
    event.preventDefault();

    if (!contactData.name.trim() || !contactData.email.trim() || !contactData.message.trim()) {
      setContactMessage("Lengkapi nama, email, dan pesan dulu ya.");
      return;
    }

    setContactMessage(
      `Terima kasih, ${contactData.name}. Pesan kamu sudah siap dikirim.`
    );
    setContactData({ name: "", email: "", message: "" });
  };

  return (
    <main className="portfolio-shell">
      <div className="noise" />
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="aurora aurora-three" />

      <nav className="nav">
        <a className="brand" href="#home" aria-label="Kembali ke hero">
          <span className="brand-mark">A</span>
          <span>Arya Dev</span>
        </a>
        <div className="nav-links" aria-label="Navigasi utama">
          <a href="#projects">Project</a>
          <a href="#process">Proses</a>
          <a href="#experience">Experience</a>
          <a href="#certificates">Certificate</a>
          <a href="#skills">Skill</a>
        </div>
      </nav>

      <section id="home" className="hero section">
        <div className="hero-copy">
          <p className="eyebrow reveal-up">UI/UX Designer & Product Thinker</p>
          <h1 className="reveal-up delay-1">
            Saya merancang interface yang indah, jelas, dan enak dipakai.
          </h1>
          <p className="hero-text reveal-up delay-2">
            Saya mengubah ide menjadi pengalaman digital yang terasa rapi dari
            sisi visual, masuk akal dari sisi alur, dan punya detail interaksi
            yang membuat user betah.
          </p>
          <div className="hero-actions reveal-up delay-3">
            <a className="primary-button" href="#projects">
              Lihat karya
            </a>
            <a className="secondary-button" href="#contact">
              Hubungi saya
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Kartu profil animasi">
          <div className="profile-card floaty">
            <div className="profile-top">
              <div>
                <p>Available for</p>
                <strong>UI/UX Design Projects</strong>
              </div>
              <span className="status-dot" />
          </div>
            <div className="avatar-stage">
              <div className="avatar-ring" />
              <div className="avatar">
                <Image
                  src="/profil.jpg"
                  alt="Foto profil Arya Dev"
                  width={220}
                  height={220}
                  priority
                />
              </div>
              <span className="spark spark-one" />
              <span className="spark spark-two" />
              <span className="spark spark-three" />
              <div className="figma-cursor">UX</div>
            </div>
            <div className="metric-grid">
              <div>
                <span>32+</span>
                <p>UI screens</p>
              </div>
              <div>
                <span>12</span>
                <p>flows</p>
              </div>
              <div>
                <span>5</span>
                <p>case studies</p>
              </div>
            </div>
          </div>

          <div className="wire-card wire-card-a">
            <span />
            <i />
            <i />
          </div>
          <div className="wire-card wire-card-b">
            <span />
            <i />
            <i />
          </div>
          <div className="orbit orbit-a">Figma</div>
          <div className="orbit orbit-b">Flow</div>
          <div className="orbit orbit-c">Test</div>
        </div>
      </section>

      <section className="marquee-band" aria-label="Keahlian utama">
        <div className="marquee-track">
          {[...skills, ...skills].map((skill, index) => (
            <span key={`${skill.name}-${index}`}>{skill.name}</span>
          ))}
        </div>
      </section>

      <section id="about" className="section photo-section">
        <div className="photo-frame reveal-up">
          <Image
            src="/profil.jpg"
            alt="Foto profil Arya Dev"
            width={520}
            height={640}
            priority
          />
          <span className="photo-glow" />
        </div>
        <div className="section-heading reveal-up delay-1">
          <p className="eyebrow">Personal Side</p>
          <h2>Desain yang saya buat selalu dimulai dari manusia.</h2>
          <p>
            Saya suka mengamati kebiasaan user, menyederhanakan alur yang rumit,
            lalu mengubahnya menjadi interface yang bersih, ekspresif, dan mudah
            dipahami. Foto profil membuat portofolio ini terasa lebih personal,
            percaya diri, dan siap dipakai sebagai halaman profesional.
          </p>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-heading reveal-up">
          <p className="eyebrow">Selected Case Studies</p>
          <h2>Project desain yang fokus ke clarity, flow, dan delight.</h2>
        </div>
        <div className="project-tools reveal-up delay-1">
          <label className="project-search">
            <span>Cari project</span>
            <input
              type="search"
              value={projectQuery}
              onChange={(event) => setProjectQuery(event.target.value)}
              placeholder="Judul, kategori, atau tools"
            />
          </label>
          <div className="category-tabs" aria-label="Filter kategori project">
            {projectCategories.map((category) => (
              <button
                key={category.name}
                type="button"
                className={projectCategory === category.name ? "active" : ""}
                onClick={() => setProjectCategory(category.name)}
              >
                {category.name === "All" ? "Semua" : category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
        <p className="result-count">
          Menampilkan {filteredProjects.length} dari {projects.length} project.
        </p>
        <div className="project-grid">
          {filteredProjects.map((project, index) => (
            <article
              className="project-card reveal-up"
              style={{ "--delay": `${index * 120}ms` }}
              key={project.title}
            >
              <div
                className="project-art"
                style={{ background: project.accent }}
              >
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
              <p className="project-type">{project.type}</p>
              <div className="project-meta">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="stack-list">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="project-actions">
                <Link href={`/projects/${project.id}`}>Detail Project</Link>
                <a href={project.liveDemo} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              </div>
            </article>
          ))}
          {!filteredProjects.length ? (
            <p className="empty-state">
              Tidak ada project yang cocok dengan pencarian.
            </p>
          ) : null}
        </div>
      </section>

      <section id="process" className="section process-section">
        <div className="section-heading reveal-up">
          <p className="eyebrow">Design Process</p>
          <h2>Dari riset kecil sampai prototype yang siap diuji.</h2>
        </div>
        <div className="process-tabs" aria-label="Pilih tahapan proses desain">
          {designProcess.map((item, index) => (
            <button
              key={item.step}
              type="button"
              className={activeProcess === index ? "active" : ""}
              onClick={() => setActiveProcess(index)}
            >
              {item.step} {item.title}
            </button>
          ))}
        </div>
        <article className="process-detail reveal-up delay-1">
          <span>{designProcess[activeProcess].step}</span>
          <div>
            <h3>{designProcess[activeProcess].title}</h3>
            <p>{designProcess[activeProcess].text}</p>
            <strong>{designProcess[activeProcess].output}</strong>
          </div>
        </article>
        <div className="process-grid">
          {designProcess.map((item, index) => (
            <article
              className={
                activeProcess === index
                  ? "process-card reveal-up active"
                  : "process-card reveal-up"
              }
              style={{ "--delay": `${index * 110}ms` }}
              key={item.step}
            >
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section split-section">
        <div className="section-heading reveal-up">
          <p className="eyebrow">Design Toolkit</p>
          <h2>Skill yang membantu desain terlihat bagus dan bekerja benar.</h2>
          <p>
            Saya fokus pada struktur informasi, konsistensi visual, prototype
            interaktif, dan feedback loop agar desain tidak berhenti sebagai
            gambar cantik saja.
          </p>
        </div>
        <div className="skill-panel">
          <div className="skill-score">
            <span>{featuredSkill.level}%</span>
            <p>Skill terkuat saat ini: {featuredSkill.name}</p>
          </div>
          <div className="skill-cloud">
          {skills.map((skill, index) => (
            <div
              className="skill-pill"
              style={{ "--delay": `${index * 90}ms` }}
              key={skill.name}
            >
              <span>{skill.name}</span>
              <i aria-hidden="true">
                <b style={{ width: `${skill.level}%` }} />
              </i>
              <small>{skill.level}%</small>
            </div>
          ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section timeline-section">
        <div className="section-heading reveal-up">
          <p className="eyebrow">Experience</p>
          <h2>Riwayat pengalaman yang disusun sebagai timeline vertikal.</h2>
        </div>
        <div className="timeline">
          {experiences.map((item) => (
            <article className="timeline-item reveal-up" key={`${item.title}-${item.startDate}`}>
              <span>{item.type}</span>
              <div>
                <div className="timeline-meta">
                  {item.startDate} - {item.endDate}
                </div>
                <h3>{item.title}</h3>
                <strong>{item.organization}</strong>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="certificates" className="section">
        <div className="section-heading reveal-up">
          <p className="eyebrow">Certifications</p>
          <h2>Sertifikat yang pernah diraih lengkap dengan penerbit dan verifikasi.</h2>
        </div>
        <div className="certificate-grid">
          {certificates.map((certificate, index) => (
            <article
              className="certificate-card reveal-up"
              style={{ "--delay": `${index * 110}ms` }}
              key={certificate.name}
            >
              <div className="certificate-image">
                <span>Certificate</span>
                <strong>{certificate.name}</strong>
              </div>
              <p className="project-type">{certificate.issuer}</p>
              <h3>{certificate.name}</h3>
              <div className="project-meta">
                <span>{certificate.issueDate}</span>
                <span>{certificate.expireDate || "Tidak expired"}</span>
              </div>
              <a href={certificate.verifyUrl} target="_blank" rel="noreferrer">
                Link Verifikasi
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="music" className="section music-section">
        <div className="section-heading reveal-up">
          <p className="eyebrow">My Favorite Songs</p>
          <h2>Playlist kecil untuk menemani eksplorasi desain.</h2>
          <p>
            Musik sering membantu saya masuk ke mood saat membuat moodboard,
            wireframe, atau prototype. Player ini sudah siap untuk file MP3
            favorit kamu.
          </p>
        </div>
        <MusicPlayer />
      </section>

      <section id="contact" className="section contact-section">
        <p className="eyebrow reveal-up">Let&apos;s Build</p>
        <h2 className="reveal-up delay-1">
          Punya ide produk? Mari ubah jadi pengalaman yang jelas dan menarik.
        </h2>
        <form className="contact-form reveal-up delay-2" onSubmit={handleContactSubmit}>
          <input
            type="text"
            value={contactData.name}
            onChange={(event) =>
              setContactData((data) => ({ ...data, name: event.target.value }))
            }
            placeholder="Nama"
          />
          <input
            type="email"
            value={contactData.email}
            onChange={(event) =>
              setContactData((data) => ({ ...data, email: event.target.value }))
            }
            placeholder="Email"
          />
          <textarea
            value={contactData.message}
            onChange={(event) =>
              setContactData((data) => ({ ...data, message: event.target.value }))
            }
            placeholder="Ceritakan kebutuhan project"
          />
          <button type="submit">Kirim pesan</button>
          {contactMessage ? <p>{contactMessage}</p> : null}
        </form>
        <div className="contact-actions reveal-up delay-2">
          <a href="mailto:Arya@example.com">Arya@example.com</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}
