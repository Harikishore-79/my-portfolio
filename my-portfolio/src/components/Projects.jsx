import "./Projects.css";

function Projects() {

  const projects = [
    {
      title: "E-Commerce Backend Platform",
      description:
        "A backend application developed using Java, Spring Boot, Spring Data JPA, Hibernate and MySQL. Provides REST APIs for product management, user management and order processing.",
      technologies:
        "Java | Spring Boot | Hibernate | JPA | MySQL",
      github:
        "https://github.com/your-github/ecommerce-backend"
    },

    {
      title: "Employee Management System",
      description:
        "A CRUD-based employee management application with REST APIs to create, update, delete and retrieve employee details.",
      technologies:
        "Java | Spring Boot | REST API | MySQL",
      github:
        "https://github.com/your-github/employee-management-system"
    }
  ];


  return (
    <section className="projects" id="projects">

      <h2>Projects</h2>

      <div className="project-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>
              {project.description}
            </p>

            <h4>
              {project.technologies}
            </h4>

            <a
              href={project.github}
              target="_blank"
              className="github-btn"
            >
              View GitHub
            </a>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;