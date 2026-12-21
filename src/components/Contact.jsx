import React, { useRef, useState } from "react";
import { FiPhone, FiMail, FiMapPin, FiArrowRight } from "react-icons/fi";
import { createRecord } from "../data/api";

const Contact = () => {
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const request = useRef(null);
  const submit = async event => {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setBusy(true);
    setResult(null);
    request.current ||= crypto.randomUUID();
    try {
      const record = await createRecord("messages", data, request.current);
      setResult({ message: "Message saved locally · " + record.id.slice(0,8) + ". No email was sent." });
      form.reset();
      request.current = null;
    } catch (error) { setResult({ error: true, message: error.message }); }
    finally { setBusy(false); }
  };
  return (
    <section id="contact" className="section shell contact-layout">
      <div>
        <h2>Say hello.</h2>
        <p className="contact-intro">Reach out to us anytime – we’re always here to hear from you!</p>
        <address className="contact-details">
          <div><FiPhone /><span><b>Phone</b><a href="tel:+919876543210">+91 98765 43210</a></span></div>
          <div><FiMail /><span><b>Email</b><a href="mailto:support@burgerhut.com">support@burgerhut.com</a></span></div>
          <div><FiMapPin /><span><b>Address</b>123 Burger Lane, Hyderabad, Telangana</span></div>
        </address>
      </div>
      <form className="form-panel contact-form" onSubmit={submit} onChange={() => { request.current = null; setResult(null); }}>
        <h3>Leave a message</h3>
        <p className="prototype-note">Local demo · Messages are saved here without email delivery.</p>
        <fieldset className="form-grid contact-fields" disabled={busy}>
          <label>Full name<input type="text" name="name" placeholder="Enter your full name" autoComplete="name" maxLength="100" required /></label>
          <label>Email<input type="email" name="email" placeholder="Enter your email address" autoComplete="email" maxLength="254" required /></label>
          <label className="full-field">Message<textarea name="message" rows="4" placeholder="Enter your message" maxLength="2000" required /></label>
          <button className="button primary full-field form-submit" type="submit">{busy ? "Sending…" : "Send Message"} <FiArrowRight /></button>
        </fieldset>
        {result && <p className={"form-status" + (result.error ? " form-error" : "")} role={result.error ? "alert" : "status"}>{result.message}</p>}
      </form>
    </section>
  );
};
export default Contact;


