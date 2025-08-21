import { profile } from '../data/profile';
import { SectionTitle } from '../components/Section';

function Achievements() {
  return (
    <div>
      <SectionTitle title="Achievements" subtitle="Highlights and milestones" emoji="🏆" />
      <div className="grid cols-2">
        {profile.achievements.map((a) => (
          <div key={a} className="card">
            <p>🏆 {a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Achievements;


