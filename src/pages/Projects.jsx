const PROJECTS = [
  {
    label: 'web · gallery',
    title: 'Art Gallery',
    desc: 'A visual gallery website showcasing artwork in a responsive grid, with category filtering and a clean lightbox-style viewing experience.',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    label: 'data science · environment',
    title: 'Green Guard',
    desc: 'A data science project analyzing environmental data to monitor and flag ecological risk factors, supporting early-warning style insights.',
    tech: ['Python', 'Data Science'],
  },
  {
    label: 'data science · security',
    title: 'Cybersecurity in DS',
    desc: 'An exploration of how data science techniques apply to cybersecurity — using data analysis to detect anomalies and potential threats.',
    tech: ['Python', 'Data Science', 'Cybersecurity'],
  },
  {
    label: 'data science · regression',
    title: 'KC House Sales',
    desc: 'A regression analysis on the King County house sales dataset to study price trends and predict housing values from key features.',
    tech: ['Python', 'Data Science', 'Maths'],
  },
  {
    label: 'web · restaurant',
    title: 'Restaurant Webpage',
    desc: 'A simple restaurant website displaying menu sections, food categories, and a visually attractive, organized layout.',
    tech: ['HTML', 'CSS'],
  },
  {
    label: 'web · forms',
    title: 'Feedback Form',
    desc: 'An interactive feedback form for submitting opinions and suggestions, with name, email, and comment fields in a clean design.',
    tech: ['HTML', 'CSS', 'Forms'],
  },
]

export default function Projects() {
  return (
    <section className="page">
      <p className="eyebrow"> projects</p>
      <h1 className="page__title">Things I've built</h1>
      <p className="page__sub">
        A mix of web development and data-driven projects, from interface design to analysis.
      </p>

      <div className="projects-grid">
        {PROJECTS.map((p) => (
          <article className="project-card" key={p.title}>
            <span className="project-card__label"> {p.label}</span>
            <h3 className="project-card__title">{p.title}</h3>
            <p className="project-card__desc">{p.desc}</p>
            <div className="project-card__tags">
              {p.tech.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
