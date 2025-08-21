import { profile } from '../data/profile';
import SocialLinks from '../components/SocialLinks';

function Contact() {
  return (
    <div>
      <h2>Contact</h2>
      <div className="card">
        <p>Feel free to reach out for collaborations or just a friendly chat.</p>
        <p>
          <a className="btn primary" href={`mailto:${profile.email}`}>Email Me</a>
        </p>
        <SocialLinks />
      </div>
    </div>
  );
}

export default Contact;


