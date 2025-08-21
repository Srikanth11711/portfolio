import { profile } from '../data/profile';
import { SectionTitle } from '../components/Section';

function Internships() {
  return (
    <div>
      <SectionTitle title="Internships" subtitle="Industry experience" emoji="💼" />
      <div className="timeline">
        {profile.internships.map((i) => (
          <div className="timeline-item" key={i.company + i.role}>
            <div className="timeline-dot" />
            <div className="timeline-content card">
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                {i.logo && <img src={i.logo} alt={i.company} width={40} height={40} style={{ borderRadius: 8 }} />}
                <div>
                  <h3>{i.role}</h3>
                  <p className="muted">{i.company} · {i.period}</p>
                </div>
              </div>
              <p style={{ marginTop: 8 }}>{i.description}</p>
              {('certificateUrl' in i) && (i as any).certificateUrl && (
                <p style={{ marginTop: 8 }}>
                  <a className="btn" href={(i as any).certificateUrl} target="_blank" rel="noreferrer noopener">Certificate</a>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Internships;


