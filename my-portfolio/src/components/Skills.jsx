function Skills() {
  const skills = [
    "Java",
    "Spring Boot",
    "Hibernate",
    "Spring Data JPA",
    "MySQL",
    "REST APIs",
    "Git",
    "GitHub",
    "React",
    "HTML",
    "CSS",
    "JavaScript"
  ];

  return (
    <section className="skills">
      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;