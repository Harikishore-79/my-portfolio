import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />

      <section id="home">
        <h1>Hi, I'm Yarrajodu Hari Kishore</h1>
        <h2>Java Backend Developer</h2>
        <p>
          Building scalable backend applications using Java, Spring Boot,
          Hibernate, Spring Data JPA and MySQL.
        </p>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <p>
          Entry-level Backend Developer with knowledge of Java, Spring Boot,
          Hibernate, Spring Data JPA, and MySQL. Passionate about building
          RESTful APIs and scalable backend systems.
        </p>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <p>E-Commerce Backend Platform</p>
        <p>Employee Management System</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Email: your-email@example.com</p>
      </section>
    </>
  );
}

export default App;