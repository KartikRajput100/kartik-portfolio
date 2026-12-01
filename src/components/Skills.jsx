
import "./Skills.css";

function Skills() {
  const skills = [
    { name: "HTML5", level: "Advanced", icon: "🌐" },
    { name: "CSS3", level: "Advanced", icon: "🎨" },
    { name: "JavaScript", level: "Intermediate", icon: "⚡" },
    { name: "React.js", level: "Intermediate", icon: "⚛️" },
    { name: "Node.js", level: "Fundamentals", icon: "🟢" },
    { name: "Express.js", level: "Fundamentals", icon: "🚀" },
    { name: "MongoDB", level: "Fundamentals", icon: "🍃" },
    { name: "Git & GitHub", level: "Intermediate", icon: "🐙" },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        <div className="skills-heading">
          <p>MY TECHNICAL EXPERTISE</p>
          <h2>My <span>Skills</span></h2>
          <p className="skills-subtitle">
            Technologies and tools I use to build web applications.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
