import { useState } from "react";

import {
  FaFacebookF,
  FaInstagram,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();

    const next = {};

    if (!form.name.trim()) {
      next.name = "Name is required.";
    }

    // Fixed the email validation regex too
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      next.email = "Please enter a valid email.";
    }

    if (!form.message.trim()) {
      next.message = "Message is required.";
    }

    setErrors(next);

    if (!Object.keys(next).length) {
      setSent(true);

      setForm({
        name: "",
        email: "",
        message: "",
      });
    }
  };

  return (
    <section id="contact" className="section-block">
      <div className="section-shell">

        <div className="contact-section">

          {/* LEFT SIDE */}
          <div className="contact-copy">
            <div className="eyebrow">
              09 — CONTACT
            </div>

            <h2>
              Let's <span className="pink-text">Connect</span>
            </h2>

            <p>
              Have something to say, want to share an idea, or just want
              to say hello? Feel free to send a message.
            </p>

            {/* SOCIAL ICONS */}
            <div className="socials">

              <a
                href="https://web.facebook.com/kenluigi04/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/_ken.luigi/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="https://github.com/kenluigidelatorre/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/ken-luigi-undefined-3b217b428/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>

            </div>
          </div>

          {/* RIGHT SIDE - FORM */}
          <form className="contact-form" onSubmit={submit}>

            <label>
              Name

              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                placeholder="Enter Your Name"
              />

              {errors.name && (
                <span className="error">
                  {errors.name}
                </span>
              )}
            </label>

            <label>
              Email

              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                placeholder="Enter Your Email"
              />

              {errors.email && (
                <span className="error">
                  {errors.email}
                </span>
              )}
            </label>

            <label>
              Message

              <textarea
                rows="6"
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
                placeholder="Write your message..."
              />

              {errors.message && (
                <span className="error">
                  {errors.message}
                </span>
              )}
            </label>

            <button
              type="submit"
              className="button primary"
            >
              Send Message
            </button>

            {sent && (
              <p className="success">
                Thanks for reaching out! Your message has been received.
              </p>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}