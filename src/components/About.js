import React from "react";

const technologies = [
  {
    name: "JavaScript",
    description: "A high-level, versatile programming language.",
    icon: "/icons/javascript.svg",
  },
  {
    name: "React",
    description: "A JavaScript library for building user interfaces.",
    icon: "/icons/react.svg",
  },
  {
    name: "Node.js",
    description: "A JavaScript runtime built on Chrome's V8 JavaScript engine.",
    icon: "/icons/nodedotjs.svg",
  },
  {
    name: "CSS",
    description:
      "A stylesheet language used for describing the presentation of a document written in HTML.",
    icon: "/icons/css3.svg",
  },
  {
    name: "HTML",
    description: "The standard markup language for creating web pages.",
    icon: "/icons/html5.svg",
  },
  {
    name: "MongoDB",
    description: "A document-based, NoSQL database.",
    icon: "/icons/mongodb.svg",
  },
  {
    name: "Express.js",
    description: "A minimal and flexible Node.js web application framework.",
    icon: "/icons/express.svg",
  },
];

const About = () => {
  return (
    <section className="page">
      <h1 className="page-title">Technologies</h1>
      <p className="page-lead">The tools I build web applications with.</p>
      <ul className="card-grid tech-grid">
        {technologies.map((tech) => (
          <li className="card tech-card" key={tech.name}>
            <span className="tech-icon">
              <img src={tech.icon} alt="" width="32" height="32" />
            </span>
            <h2 className="card-title">{tech.name}</h2>
            <p>{tech.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default About;
