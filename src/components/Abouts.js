import React from "react";

const sections = [
  {
    title: "Education",
    text: "My name is Sandeep Vaskuri, currently pursuing my final year of B.Tech in Information Technology at Vishnu Institute of Technology, Bhimavaram, with a CGPA of 8.25. I completed my intermediate education at Sri Chaitanya Junior College with a percentage of 95.1 and my schooling at Dr.KKR Gowtham [E.M] School with a percentage of 88.6.",
  },
  {
    title: "Technical Skills",
    text: "Over the past four years, I have acquired skills in programming languages such as Java, C, and Python, along with full-stack web development. I am proficient with databases like MongoDB and Firebase. Additionally, I have experience with frameworks like React.js and Bootstrap, tools such as Weka and Git, and have gained knowledge in DevOps through a workshop.",
  },
  {
    title: "Projects",
    text: "I have built several projects including a chat web application, a food donation web application and a waste recycling web application (as a team member). These projects have helped me hone my problem-solving skills and apply my technical knowledge effectively.",
  },
  {
    title: "Goals",
    text: "My short-term goal is to secure a position in a reputable company, while my long-term goal is to reach a leadership role within the organization. I am passionate about my career and dedicated to continuous learning and improvement.",
  },
  {
    title: "Personal Interests",
    text: "In my free time, I enjoy playing cricket and reading newspapers, which helps me stay updated and maintain a balanced lifestyle.",
  },
];

const Abouts = () => {
  return (
    <section className="page">
      <h1 className="page-title">About Me</h1>
      <div className="about-grid">
        {sections.map((s) => (
          <article className="card about-card" key={s.title}>
            <h2 className="card-title">{s.title}</h2>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Abouts;
