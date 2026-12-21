import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="home">
      <div className="home-intro">
        <p className="greeting">Hi, my name is</p>
        <h1 className="name">Sandeep Vaskuri</h1>
        <p className="role">Software Developer</p>
        <p className="description">
          A passionate developer specializing in creating beautiful and
          functional web applications.
        </p>
        <div className="home-actions">
          <Link to="/projects" className="btn btn-primary">
            View projects
          </Link>
          <Link to="/contact" className="btn btn-ghost">
            Contact me
          </Link>
        </div>
        <ul className="social-links">
          <li>
            <a
              href="https://github.com/Sandeep12a7"
              aria-label="GitHub profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/github.png" alt="" width="30" height="30" />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/sandeep-vaskuri"
              aria-label="LinkedIn profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/linkedin.png" alt="" width="30" height="30" />
            </a>
          </li>
          <li>
            <Link to="/contact" aria-label="Send me a message">
              <img src="/new.png" alt="" width="30" height="30" />
            </Link>
          </li>
        </ul>
      </div>
      <div className="home-image">
        <img
          src="/programmer.svg"
          alt="Illustration of a programmer at a desk"
          width="500"
          height="437"
        />
      </div>
    </section>
  );
};

export default Home;
