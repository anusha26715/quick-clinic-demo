import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { doctors } from './data';

function LandingPage() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filteredDoctors = doctors.filter(
    doc =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Find a Doctor</h1>
      <input
        type="text"
        placeholder="Search by name or specialization"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: '8px', width: '100%', marginBottom: '20px' }}
      />
      <div className="doctor-list">
        {filteredDoctors.map(doc => (
          <div
            key={doc.id}
            className="doctor-card"
            style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', marginBottom: '16px', display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            onClick={() => navigate(`/doctor/${doc.id}`)}
          >
            <img
              src={doc.profileImage}
              alt={doc.name}
              style={{ width: '80px', height: '80px', borderRadius: '50%', marginRight: '16px', objectFit: 'cover' }}
            />
            <div>
              <h2 style={{ margin: 0 }}>{doc.name}</h2>
              <p style={{ margin: '4px 0' }}>{doc.specialization}</p>
              <span style={{ color: doc.availability === 'Available Today' ? 'green' : doc.availability === 'Fully Booked' ? 'red' : 'orange' }}>
                {doc.availability}
              </span>
            </div>
          </div>
        ))}
        {filteredDoctors.length === 0 && <p>No doctors found.</p>}
      </div>
    </div>
  );
}

export default LandingPage;