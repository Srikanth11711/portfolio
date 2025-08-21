import ThemeToggle from './ThemeToggle';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'coding', label: 'Coding' },
  { id: 'projects', label: 'Projects' },
  { id: 'internships', label: 'Internships' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' }
];

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="brand"><span className="gradient-text">Portfolio</span></div>
        <div className="navlinks">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>{s.label}</a>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;


