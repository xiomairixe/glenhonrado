import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import emailjs from "@emailjs/browser";

import GlobalStyles from "./portfolio/GlobalStyles";
import ProjectModal from "./portfolio/ProjectModal";
import ContactModal from "./portfolio/ContactModal";

import Nav from "./portfolio/sections/Nav";
import Hero from "./portfolio/sections/Hero";
import About from "./portfolio/sections/About";
import Work from "./portfolio/sections/Work";
import TechStack from "./portfolio/sections/TechStack";
import Process from "./portfolio/sections/Process";
import Experience from "./portfolio/sections/Experience";
import Testimonials from "./portfolio/sections/Testimonials";
import Contact from "./portfolio/sections/Contact";
import Footer from "./portfolio/sections/Footer";
import AboutPage from "./portfolio/sections/AboutPage";

// EmailJS credentials — from your dashboard at dashboard.emailjs.com
const EMAILJS_SERVICE_ID = "service_09z44wz";
const EMAILJS_TEMPLATE_ID = "template_e7dqknm";
const EMAILJS_PUBLIC_KEY = "wkqj8O7W2q3M8h37j";

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) return;
    setSending(true);
    setSendError("");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: formData.name, from_email: formData.email, message: formData.message },
        EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setSendError("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="gh-root">
      <GlobalStyles />

      {/* Nav + Footer + modals stay mounted across every route */}
      <Nav navOpen={navOpen} setNavOpen={setNavOpen} onContactClick={() => setContactOpen(true)} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Experience />
              <TechStack />
              <Work onSelectProject={setActiveProject} />
              <Process />
              <Testimonials />
              <Contact
                formData={formData}
                setFormData={setFormData}
                submitted={submitted}
                sending={sending}
                sendError={sendError}
                onSubmit={handleSubmit}
              />
            </>
          }
        />

        <Route path="/about" element={<AboutPage />} />
      </Routes>

      <Footer />

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        formData={formData}
        setFormData={setFormData}
        submitted={submitted}
        sending={sending}
        sendError={sendError}
        onSubmit={handleSubmit}
      />
    </div>
  );
}