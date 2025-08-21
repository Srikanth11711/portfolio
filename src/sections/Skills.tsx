import { profile } from '../data/profile';

function Pill({ text }: { text: string }) {
  return <span className="tag" style={{ marginRight: 8, marginBottom: 8 }}>{text}</span>;
}

function Skills() {
  const s = profile.skills;
  return (
    <div>
      <h2>Skills</h2>
      <div className="grid cols-2">
        <div className="card">
          <h3>Languages</h3>
          <div>{s.languages.map((x) => <Pill key={x} text={x} />)}</div>
        </div>
        <div className="card">
          <h3>Frameworks</h3>
          <div>{s.frameworks.map((x) => <Pill key={x} text={x} />)}</div>
        </div>
        <div className="card">
          <h3>Tools</h3>
          <div>{s.tools.map((x) => <Pill key={x} text={x} />)}</div>
        </div>
        <div className="card">
          <h3>Databases</h3>
          <div>{s.databases.map((x) => <Pill key={x} text={x} />)}</div>
        </div>
      </div>
    </div>
  );
}

export default Skills;


