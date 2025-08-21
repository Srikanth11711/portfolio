import { profile } from '../data/profile';
import { SectionTitle } from '../components/Section';
import Reveal from '../components/Reveal';

function Education() {
  return (
    <div>
      <SectionTitle title="Education" subtitle="Academic background" emoji="🎓" />
      <div className="timeline">
        {profile.education.map((e) => (
          <Reveal className="timeline-item" key={e.degree + e.school}>
            <div className="timeline-dot" />
            <div className="timeline-content card">
              <h3>{e.degree}</h3>
              <p className="muted">{e.school}</p>
              <p>{e.period}</p>
              {e.grade && <p className="muted">{e.grade}</p>}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default Education;


