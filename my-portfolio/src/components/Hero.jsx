import "./Hero.css";
import profile from "../assets/Photo.jpg";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-image">
        <img src={profile} alt="Hari Kishore" width="300" />
      </div>


      <div className="hero-content">

        <h1>
          Hi, I'm Yarrajodu <span>Hari Kishore</span>
        </h1>

        <h2>
          Java Backend Developer
        </h2>

        <h3 className="typing">
          Spring Boot Developer | REST API Developer | Full Stack Learner
        </h3>


        <p>
          Building scalable backend applications using Java,
          Spring Boot, Hibernate, Spring Data JPA and MySQL.
        </p>


 <div className="hero-image">
        <img src={Photo} alt="Hari Kishore" />
      </div>

        <div className="hero-buttons">

          <a href="/Hari_Kishore_Resume.pdf" className="btn">
            View Resume
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            className="btn outline"
          >
            GitHub
          </a>


          <a
            href="https://linkedin.com/"
            target="_blank"
            className="btn outline"
          >
            LinkedIn
          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;