import { profile } from '../data/profile';

function About() {
  return (
    <div className="grid cols-2">
      <div className="card">
        <h2>About</h2>
        <p>{profile.bio}</p>
      </div>
      <div className="card">
        <h3>Contact</h3>
        <p className="muted">Email</p>
        <p><a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a></p>
        {profile.phone && (
          <>
            <p className="muted">Phone</p>
            <p><a className="btn" href={`tel:${profile.phone}`}>{profile.phone}</a></p>
          </>
        )}
      </div>
    </div>
  );
}

export default About;


