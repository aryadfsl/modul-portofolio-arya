import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="noise" />
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />

      <section className="not-found-content">
        <p className="eyebrow">404 Page</p>
        <h1>Halaman tidak ditemukan.</h1>
        <p>
          Link yang kamu buka tidak tersedia atau sudah berpindah. Kembali ke
          halaman utama untuk melihat portfolio, project, skill, dan musik.
        </p>
        <div className="not-found-actions">
          <Link className="primary-button" href="/">
            Kembali ke Home
          </Link>
          <Link className="secondary-button" href="/#projects">
            Lihat Project
          </Link>
        </div>
      </section>
    </main>
  );
}
