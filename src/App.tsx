import Navbar from './components/Navbar';
import SocialLinks from './components/SocialLinks';
import Home from './sections/Home';
import About from './sections/About';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Coding from './sections/Coding';
import Projects from './sections/Projects';
import Internships from './sections/Internships';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import { profile } from './data/profile';

function App() {
  return (
    <div>
      <Navbar />
      <main className="container">
        <section id="home"><Home /></section>
        <section id="about"><About /></section>
        <section id="education"><Education /></section>
        <section id="skills"><Skills /></section>
        <section id="coding"><Coding /></section>
        <section id="projects"><Projects /></section>
        <section id="internships"><Internships /></section>
        <section id="achievements"><Achievements /></section>
        <section id="contact"><Contact /></section>
      </main>
      <footer className="footer">
        <SocialLinks />
        <p className="muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;


