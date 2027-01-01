import React from 'react'
import Reveal from '../ui/Reveal'

const groups = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'C++', 'Java', 'Dart', 'SQL'] },
  { title: 'Frontend', items: ['React.js', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Backend & Data', items: ['Node.js', 'NestJS', 'REST APIs', 'PostgreSQL', 'Supabase', 'Prisma'] },
  { title: 'App Development', items: ['Flutter', 'Riverpod', 'Android Studio'] },
  { title: 'AI / Machine Learning', items: ['TensorFlow', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Linux'] },
]

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-head"><span>04 / Toolkit</span><div /></div>
      <Reveal>
        <div className="section-intro">
          <h2>A toolkit for <em>building end to end.</em></h2>
          <div className="section-intro-side">
            <p>My toolkit covers the layers I use to turn ideas into working products: interfaces, APIs, databases, mobile apps, developer tooling and machine-learning workflows.</p>
          </div>
        </div>
      </Reveal>
      <div className="skill-grid">
        {groups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 60}>
            <article className="card skill-card">
              <h3>{group.title}</h3>
              <ul className="tags">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
