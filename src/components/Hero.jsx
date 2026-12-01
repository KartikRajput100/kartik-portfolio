
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <div className="hero-content">
          <p className="hero-greeting">HELLO, I'M</p>

          <h1>
            Kartik <span>Rajput</span>
          </h1>

          <h2>Full Stack Web Developer</h2>

          <p className="hero-description">
            I am a BCA graduate passionate about building
            modern, responsive and user-friendly web
            applications using React.js, JavaScript and
            modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="hero-social">
            <span>Based in India</span>
            <span>•</span>
            <span>Available for Opportunities</span>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-box">
            <div className="hero-initials">KR</div>
            <p>Web Developer</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
