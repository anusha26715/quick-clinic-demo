import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doctors } from './data';

function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctors.find(doc => doc.id === Number(id));

  const [form, setForm] = useState({ name: '', email: '', datetime: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!doctor) return <div>Doctor not found.</div>;

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container" style={{ maxWidth: 400, margin: '0 auto', padding: 24 }}>
        <h2>Appointment Confirmed!</h2>
        <p>Thank you, {form.name}. Your appointment with {doctor.name} is booked for {form.datetime}.</p>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: 400, margin: '0 auto', padding: 24 }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>&larr; Back</button>
      <h2>Book Appointment with {doctor.name}</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Date & Time:</label>
          <input
            type="datetime-local"
            name="datetime"
            value={form.datetime}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px', fontSize: 16 }}>Book</button>
      </form>
    </div>
  );
}

export default BookAppointment;