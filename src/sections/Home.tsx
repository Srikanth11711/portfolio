import { profile } from '../data/profile';
import Reveal from '../components/Reveal';

function Home() {
  return (
    <Reveal className="hero">
      <div>
        <span className="tag">👋 Welcome</span>
        <h1><span className="gradient-text">{profile.name}</span></h1>
        <p className="muted">{profile.role} · {profile.location}</p>
        <p style={{ maxWidth: 700 }}>{profile.bio}</p>
        <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
          <a className="btn primary" href={profile.resumeUrl}>Download Resume</a>
          <a className="btn" href="#projects">View Projects</a>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <img
          className="avatar"
          src={profile.avatarUrl}
          srcSet={profile.avatar2xUrl ? `${profile.avatarUrl} 1x, ${profile.avatar2xUrl} 2x` : undefined}
          sizes="(max-width: 900px) 220px, 220px"
          width={220}
          height={220}
          alt={profile.name}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </Reveal>
  );
}

export default Home;


