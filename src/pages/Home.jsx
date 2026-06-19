export default function Home({ onNavigate }) {
  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow"> portfolio</p>
          <h1 className="hero__title">
            Hi, I'm Srivalli.
            <br />
            I build things and study how data thinks.
          </h1>
          <p className="hero__sub">
            Student exploring web development, data science, and cybersecurity —
            with a habit of turning each new idea into a small working project.
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary" onClick={() => onNavigate('projects')}>
              View Projects
            </button>
            <button className="btn btn--ghost" onClick={() => onNavigate('contact')}>
              Get in Touch
            </button>
          </div>
        </div>

        <div className="hero__portrait">
          <div className="portrait-frame">
            <img
              src="valli.jpeg"
              alt="Portrait placeholder — replace with your photo"
            />
          </div>
        </div>
      </section>

      <section className="strip">
        <div className="strip__item">
          <span className="strip__label">Data Science</span>
        </div>
        <div className="strip__item">
          <span className="strip__label">Cybersecurity</span>
        </div>
        <div className="strip__item">
          <span className="strip__label">DSA</span>
        </div>
        <div className="strip__item">
          <span className="strip__label">React JS</span>
        </div>
      </section>
    </>
  )
}
