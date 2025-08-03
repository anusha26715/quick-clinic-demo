import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doctors } from './data';

function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctors.find(doc => doc.id === Number(id));

  if (!doctor) return <div>Doctor not found.</div>;

  return (
    <div className="container" style={{ maxWidth: 600, margin: '0 auto', padding: 24 }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>&larr; Back</button>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
        <img src={doctor.profileImage} alt={doctor.name} style={{ width: 100, height: 100, borderRadius: '50%', marginRight: 24, objectFit: 'cover' }} />
        <div>
          <h1 style={{ margin: 0 }}>{doctor.name}</h1>
          <p style={{ margin: '4px 0' }}>{doctor.specialization}</p>
          <span style={{ color: doctor.availability === 'Available Today' ? 'green' : doctor.availability === 'Fully Booked' ? 'red' : 'orange' }}>
            {doctor.availability}
          </span>
        </div>
      </div>
      <p>{doctor.bio}</p>
      <h3>Availability Schedule</h3>
      <ul>
        {doctor.schedule.map((slot, idx) => (
          <li key={idx}>{slot.day}: {slot.time}</li>
        ))}
      </ul>
      <button
        style={{ marginTop: 24, padding: '12px 24px', fontSize: 16 }}
        onClick={() => navigate(`/book/${doctor.id}`)}
        disabled={doctor.availability !== 'Available Today'}
      >
        Book Appointment
      </button>
      {doctor.availability !== 'Available Today' && (
        <p style={{ color: 'red', marginTop: 8 }}>Doctor is not available for booking right now.</p>
      )}
    </div>
  );
}

export default DoctorProfile;