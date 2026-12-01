
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-heading">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">

          <div className="about-left">
            <h3>I'm Kartik Rajput</h3>

            <p>
              I am a BCA graduate from Graphic Era Deemed
              to be University with a strong foundation in
              Web Development and Frontend Technologies.
            </p>

            <p>
              I enjoy creating responsive websites and
              web applications. I have hands-on experience
              working with React.js, JavaScript, HTML and CSS.
            </p>

            <p>
              My goal is to start my career as a Junior Web
              Developer and continuously improve my
              technical skills by building real-world projects.
            </p>
          </div>

          <div className="about-right">

            <div className="about-info-card">
              <span>🎓</span>
              <div>
                <h4>Education</h4>
                <p>Bachelor of Computer Applications (BCA)</p>
              </div>
            </div>

            <div className="about-info-card">
              <span>💻</span>
              <div>
                <h4>Specialization</h4>
                <p>Web Application Development</p>
              </div>
            </div>

            <div className="about-info-card">
              <span>🚀</span>
              <div>
                <h4>Career Goal</h4>
                <p>Full Stack Web Developer</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
