import { useState } from "react";
import { email } from "../data";
import { Icon } from "./Hero";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <section className="block closing" id="contact" aria-labelledby="contact-title">
      <div className="closing-inner" data-reveal>
        <h2 id="contact-title">
          If you’re still here,
          <br />
          <span className="dim">let’s build something.</span>
        </h2>
        <p>A role, a product, or an idea that won’t leave you alone. I’d love to hear about it.</p>
        <div className="profile-actions">
          <a className="btn btn-dark" href={`mailto:${email}`}>
            <Icon name="Email" /> Send an email
          </a>
          <button className="btn btn-light" onClick={copyEmail}>
            {copied ? "Copied ✓" : "Copy email"}
          </button>
          <span className="sr-only" role="status">
            {copied ? "Email address copied" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
