import React, { useState } from 'react';

export default function Reservations() {
  const [form, setForm] = useState({
    time_slot: '',
    guests: 1,
    name: '',
    email: '',
    phone: ''
  });
  const [message, setMessage] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setMessage(null);
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setMessage({ type: 'success', text: data.message });
      } else {
        setMessage({ type: 'error', text: data.error || 'Booking failed' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Server unreachable' });
    }
  };

  return (
    <section className="reservation-section">
      <h2>Book a Table</h2>
      <form onSubmit={submit} className="form reservation-form">
        <label>
          Time Slot:
          <input
            type="datetime-local"
            value={form.time_slot}
            onChange={e => setForm({ ...form, time_slot: e.target.value })}
            required
          />
        </label>
        <label>
          Number of Guests:
          <input
            type="number"
            min="1"
            max="30"
            value={form.guests}
            onChange={e => setForm({ ...form, guests: parseInt(e.target.value) })}
            required
          />
        </label>
        <label>
          Name:
          <input
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
          />
        </label>
        <label>
          Phone (optional):
          <input
            type="tel"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
          />
        </label>
        <button type="submit">Reserve</button>
      </form>

      {message && (
        <div className={message.type === 'success' ? 'success' : 'error'}>
          {message.text}
        </div>
      )}

      <p className="note">
        Note: This demo assigns a random available table number (1–30) if slots are free.
      </p>
    </section>
  );
}
