import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header>
        {/* ROUND PROFILE IMAGE */}
        <img src="sanjana.jpg.jpeg" class="profile-img" alt="profile"></img>
        <h1>Hi, I'm Sanjana</h1>
        <p>Web Developer | Designer | Learner</p>
      </header>

      <section>
        <h2>About Me</h2>
        <div className="about">
          <p>
            I am a passionate beginner web developer who loves creating clean
            and creative websites using HTML, CSS and JavaScript.
          </p>
        </div>
      </section>

      <section>
        <h2>Skills</h2>
        <div className="skills">
          <div className="skill-box">HTML</div>
          <div className="skill-box">CSS</div>
          <div className="skill-box">JavaScript</div>
          <div className="skill-box">React (Basics)</div>
        </div>
      </section>

      <section>
        <h2>Projects</h2>
        <div className="projects">
          <div className="project">
            <h3>Student Mini App</h3>
            <p>A simple app using HTML, CSS and JavaScript.</p>
          </div>

          <div className="project">
            <h3>Calculator</h3>
            <p>Basic calculator using JavaScript.</p>
          </div>

          <div className="project">
            <h3>Portfolio Website</h3>
            <p>This creative personal portfolio.</p>
          </div>
        </div>
      </section>

      <section>
        <h2>Contact Me</h2>
        <div className="contact">
          <a href="#">Email</a>
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
        </div>
      </section>

      <footer>© 2026 | Designed by Sanjana</footer>
    </div>
  );
}

export default App;