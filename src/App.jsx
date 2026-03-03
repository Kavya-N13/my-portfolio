import React from "react";
function App() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Kavya</h1>
        <p>Aspiring Software Developer | React & Cloud Enthusiast</p>
      </section>

      <section>
        <h2>About Me</h2>
        <p>
          I am a Computer Science student passionate about building web
          applications using React and exploring Cloud Computing concepts.
          Currently working on academic and personal projects to strengthen my development skills.
        </p>
      </section>

      <section>
        <h2>Skills</h2>
        <ul>
          <li>Java</li>
          <li>React</li>
          <li>MongoDB</li>
          <li>Git & GitHub</li>
          <li>Basics of Azure</li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        <div className="project">
          <h3>Student Grade Predictor</h3>
          <p>A simple app that predicts grade based on marks input.</p>
        </div>

        <div className="project">
          <h3>To-Do App</h3>
          <p>A task management app with add/delete functionality.</p>
        </div>
      </section>

      <section>
        <h2>Contact</h2>
        <p>Email: kavyanirmal.1307@gmail.com</p>
        <p>GitHub: https://github.com/Kavya-N13</p>
      </section>
    </div>
  );
}

export default App;