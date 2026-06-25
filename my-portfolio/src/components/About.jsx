import "./About.css";

function About() {
  const skills = [
    "Java",
    "Spring Boot",
    "Hibernate",
    "Spring Data JPA",
    "MySQL",
    "REST APIs",
    "React",
    "Git & GitHub"
  ];

  return (
    <section className="about" id="about">

      <div className="about-container">

        <h2>About Me</h2>

        <p>
          Entry-level Backend Developer with good knowledge of Java,
          Spring Boot, Hibernate, Spring Data JPA, and MySQL.
          Skilled in developing RESTful APIs, CRUD applications,
          and scalable backend systems.
          Currently expanding my skills in React and Full Stack Development.
        </p>


        <h3>Technical Skills</h3>

        <div className="skills-container">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}

export default About;