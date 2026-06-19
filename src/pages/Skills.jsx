const SKILLS = [
  {
    tag: '01',
    name: 'HTML',
    desc: 'Structured, semantic web pages — headings, forms, links, and accessible page layout.',
  },
  {
    tag: '02',
    name: 'CSS',
    desc: 'Styling with layout systems, spacing, color, and simple animations for navigation bars, cards, and buttons.',
  },
  {
    tag: '03',
    name: 'React JS',
    desc: 'Building component-based interfaces with state, props, and hooks for interactive single-page apps.',
  },
  {
    tag: '04',
    name: 'DSA',
    desc: 'Data structures and algorithms — arrays, linked lists, stacks, sorting, and searching problems with a focus on time complexity.',
  },
  {
    tag: '05',
    name: 'Basic Python',
    desc: 'Core programming fundamentals — variables, loops, functions — used for small scripts and problem-solving.',
  },
]

export default function Skills() {
  return (
    <section className="page">
      <p className="eyebrow"> skills</p>
      <h1 className="page__title">What I work with</h1>
      <p className="page__sub">
        A growing toolkit from front-end development to data structures and core programming.
      </p>

      <div className="skills-grid">
        {SKILLS.map((s) => (
          <div className="skill-card" key={s.name}>
            <span className="skill-card__tag">{s.tag}</span>
            <h3 className="skill-card__name">{s.name}</h3>
            <p className="skill-card__desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
