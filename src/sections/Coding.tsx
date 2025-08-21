import { profile } from '../data/profile';

function Coding() {
  return (
    <div>
      <h2>Coding Profiles</h2>
      <div className="grid cols-3">
        {profile.codingProfiles.map((p) => (
          <a key={p.platform} href={p.url} target="_blank" rel="noreferrer noopener" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h3>{p.platform}</h3>
            <p className="muted">{p.username}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Coding;


