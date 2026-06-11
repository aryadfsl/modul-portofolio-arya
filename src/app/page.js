import Image from "next/image";
import MusicPlayer from "./MusicPlayer";

const projects = [
  {
    title: "Fintech Flow Redesign",
    type: "UX case study",
    description:
      "Merancang ulang dashboard transaksi agar tim bisa membaca data penting dalam kurang dari 10 detik.",
    stack: ["Research", "Wireframe", "Prototype"],
    accent: "linear-gradient(135deg, #f2dfb0, #7a5a31 58%, #111111)",
  },
  {
    title: "Travel Booking Experience",
    type: "Mobile app design",
    description:
      "Menyusun alur booking wisata yang lebih singkat dengan filter visual, itinerary, dan checkout jelas.",
    stack: ["User Flow", "Design System", "Usability"],
    accent: "linear-gradient(135deg, #ffffff, #d6b56d 48%, #191919)",
  },
  {
    title: "Learning Product Interface",
    type: "Product design",
    description:
      "Mendesain pengalaman belajar dengan progress yang mudah dipahami, modul rapi, dan quiz interaktif.",
    stack: ["UI Audit", "Interaction", "Testing"],
    accent: "linear-gradient(135deg, #9a7042, #242424 54%, #f2dfb0)",
  },
];

const skills = [
  "User Research",
  "Wireframing",
  "Prototyping",
  "Figma",
  "UI Design",
  "UX Writing",
  "Design System",
  "Usability Test",
];

const designProcess = [
  {
    step: "01",
    title: "Discover",
    text: "Memahami kebutuhan user, masalah bisnis, dan konteks produk sebelum membuat visual.",
  },
  {
    step: "02",
    title: "Define",
    text: "Merangkum insight menjadi user flow, problem statement, dan prioritas fitur.",
  },
  {
    step: "03",
    title: "Design",
    text: "Membuat wireframe, visual UI, prototype, dan micro-interaction yang terasa natural.",
  },
  {
    step: "04",
    title: "Validate",
    text: "Menguji desain, membaca feedback, lalu memperbaiki detail sampai pengalaman lebih mulus.",
  },
];

const timeline = [
  {
    year: "2024",
    title: "Mulai mendalami prinsip UI/UX",
    text: "Belajar layout, hierarchy, color system, dan bagaimana desain membantu user mengambil keputusan.",
  },
  {
    year: "2025",
    title: "Membangun prototype dan design system",
    text: "Membuat komponen yang konsisten, alur interaksi, dan dokumentasi desain untuk produk digital.",
  },
  {
    year: "2026",
    title: "Fokus ke experience yang lebih manusiawi",
    text: "Menggabungkan riset ringan, visual premium, motion, dan validasi agar desain terasa matang.",
  },
];

export default function Home() {
  return (
    <main className="portfolio-shell">
      <div className="noise" />
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="aurora aurora-three" />

      <nav className="nav">
        <a className="brand" href="#home" aria-label="Kembali ke hero">
          <span className="brand-mark">R</span>
          <span>Arya Dev</span>
        </a>
        <div className="nav-links" aria-label="Navigasi utama">
          <a href="#projects">Project</a>
          <a href="#process">Proses</a>
          <a href="#skills">Skill</a>
          <a href="#music">Musik</a>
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
            <span key={`${skill}-${index}`}>{skill}</span>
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
        <div className="project-grid">
          {projects.map((project, index) => (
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
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="stack-list">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="section process-section">
        <div className="section-heading reveal-up">
          <p className="eyebrow">Design Process</p>
          <h2>Dari riset kecil sampai prototype yang siap diuji.</h2>
        </div>
        <div className="process-grid">
          {designProcess.map((item, index) => (
            <article
              className="process-card reveal-up"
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
        <div className="skill-cloud">
          {skills.map((skill, index) => (
            <span
              className="skill-pill"
              style={{ "--delay": `${index * 90}ms` }}
              key={skill}
            >
              {skill}
            </span>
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

      <section className="section timeline-section">
        <div className="section-heading reveal-up">
          <p className="eyebrow">Journey</p>
          <h2>Proses belajar yang terus bergerak.</h2>
        </div>
        <div className="timeline">
          {timeline.map((item) => (
            <article className="timeline-item reveal-up" key={item.year}>
              <span>{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <p className="eyebrow reveal-up">Let&apos;s Build</p>
        <h2 className="reveal-up delay-1">
          Punya ide produk? Mari ubah jadi pengalaman yang jelas dan menarik.
        </h2>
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
