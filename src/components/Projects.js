import React from "react";

const projectData = [
  {
    title: "TravelVerse",
    description:
      "A travel guide web app for places across Andhra Pradesh, Telangana, Karnataka, Kerala and Tamil Nadu, with sign-up and login.",
    stack: ["Node.js", "Express", "EJS", "Firebase"],
    link: "https://github.com/Sandeep12a7/travelverse-nodejs-express",
  },
  {
    title: "ChatApp",
    description:
      "A real-time chat web app with user sign-up and login, built with a React front end and a Node.js back end.",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Socket.IO"],
    link: "https://github.com/Sandeep12a7/chatapp2",
  },
];

const Projects = () => {
  return (
    <section className="page">
      <h1 className="page-title">My Projects</h1>
      <p className="page-lead">Source code for each project is on GitHub.</p>
      <ul className="card-grid project-grid">
        {projectData.map((project) => (
          <li key={project.title} className="card project-card">
            <h2 className="card-title">{project.title}</h2>
            <p>{project.description}</p>
            <ul className="tags" aria-label="Built with">
              {project.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a
              className="card-link"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              View code on GitHub
              <span className="visually-hidden"> for {project.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Projects;
