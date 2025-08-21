import { profile } from '../data/profile';
import { SectionTitle } from '../components/Section';
import Reveal from '../components/Reveal';
import { projectImageFor } from '../utils/image';

function Projects() {
  return (
    <div>
      <SectionTitle title="Projects" subtitle="Some things I've built" emoji="🧩" />
      <div className="grid cols-3">
        {profile.projects.map((prj) => (
          <Reveal key={prj.title} className="card project-card">
            <div className="project-cover">
              <img className="project-img" src={projectImageFor(prj.title, prj.image)} alt={prj.title} />
              <div className="project-overlay">
                <div className="project-overlay-inner">
                  <h3>{prj.title}</h3>
                  <p className="muted" style={{ marginTop: 4 }}>{prj.description}</p>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
              {prj.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {prj.links.map((l) => (
                <a key={l.label} className="btn" href={l.href} target="_blank" rel="noreferrer noopener">{l.label}</a>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default Projects;


