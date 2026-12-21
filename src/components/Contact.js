import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceId = "service_1xdn88o";
    const templateId = "template_33iouar";
    const publicKey = "gmKjHFVhktFpsCbDJ";

    const templateParams = {
      from_name: name,
      from_email: email,
      to_name: "Sandeep",
      message: message,
    };

    emailjs
      .send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        setStatus("success");
        setSubmitMessage("Thanks, your message has been sent.");
        setIsSubmitting(false);
        setName("");
        setEmail("");
        setMessage("");
      })
      .catch((error) => {
        console.error("Error sending email:", error);
        setStatus("error");
        setSubmitMessage(
          "Your message couldn't be sent. Please try again later."
        );
        setIsSubmitting(false);
      });
  };

  return (
    <section className="page">
      <div className="card contact-card">
        <h1 className="page-title">Contact Me</h1>
        <p className="page-lead">
          Have a question or an opportunity? Send me a message.
        </p>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              placeholder="Your name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              cols="30"
              rows="5"
              placeholder="Your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send message"}
          </button>
        </form>
        <p
          className={`submit-message ${status}`}
          role="status"
          aria-live="polite"
        >
          {submitMessage}
        </p>
      </div>
    </section>
  );
};

export default Contact;
