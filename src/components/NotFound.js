import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="page not-found">
      <p className="eyebrow">404</p>
      <h1 className="page-title">This page doesn't exist</h1>
      <p className="page-lead">The link may be old or mistyped.</p>
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </section>
  );
};

export default NotFound;
