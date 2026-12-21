import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Abouts from "./components/Abouts";
import NotFound from "./components/NotFound";

const titles = {
  "/": "Sandeep Vaskuri | Portfolio",
  "/about": "About | Sandeep Vaskuri",
  "/technologies": "Technologies | Sandeep Vaskuri",
  "/projects": "Projects | Sandeep Vaskuri",
  "/contact": "Contact | Sandeep Vaskuri",
};

const PageEffects = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titles[pathname] || "Page not found | Sandeep Vaskuri";
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <Router>
      <PageEffects />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Abouts />} />
          <Route path="/technologies" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
