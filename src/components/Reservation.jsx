import React, { useRef, useState } from "react";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import { createRecord } from "../data/api";

const Reservation = () => {
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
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
      const record = await createRecord("reservations", { ...data, guests: Number(data.guests) }, request.current);
      setResult({ message: "Reservation request saved locally · " + record.id.slice(0, 8) + ". No table is confirmed." });
      form.reset();
      setDate("");
      setTime("");
      request.current = null;
    } catch (error) { setResult({ error: true, message: error.message }); }
    finally { setBusy(false); }
  };
  const today = new Date();
  const localDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2,"0"), String(today.getDate()).padStart(2,"0")].join("-");
  return (
    <section id="reservations" className="section reservation-section">
      <div className="shell reservation-layout">
        <div className="reservation-copy">
          <FiCalendar className="reservation-icon" />
          <h2>Save a seat.</h2>
          <p>Planning a visit? Reserve your spot in advance and skip the wait!</p>
          <p className="prototype-note">Local demo · Requests are stored on this computer only.</p>
        </div>
        <form className="form-panel" onSubmit={submit} onChange={() => { request.current = null; setResult(null); }}>
          <fieldset className="form-grid" disabled={busy}>
            <label>Full name<input name="name" type="text" placeholder="Enter your full name" autoComplete="name" maxLength="100" required /></label>
            <label>Email<input name="email" type="email" placeholder="Enter your email address" autoComplete="email" maxLength="254" required /></label>
            <label>Date<span className={"picker-field" + (!date ? " is-empty" : "")}><input name="date" type="date" min={localDate} value={date} onChange={e => setDate(e.target.value)} required />{!date && <span className="picker-placeholder" aria-hidden="true">Select a date</span>}</span></label>
            <label>Time<span className={"picker-field" + (!time ? " is-empty" : "")}><input name="time" type="time" value={time} onChange={e => setTime(e.target.value)} required />{!time && <span className="picker-placeholder" aria-hidden="true">Select a time</span>}</span></label>
            <label className="full-field">Number of guests<input name="guests" type="number" placeholder="Enter number of guests" min="1" max="99" required /></label>
            <button type="submit" className="button primary full-field form-submit">{busy ? "Submitting…" : "Request Reservation"} <FiArrowRight /></button>
          </fieldset>
          {result && <p role={result.error ? "alert" : "status"} className={"form-status" + (result.error ? " form-error" : "")}>{result.message}</p>}
        </form>
      </div>
    </section>
  );
};
export default Reservation;


