import React, { useState, useEffect } from 'react';

const ProfessionalsList = () => {
  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    specialization: '',
    verified: ''
  });

  useEffect(() => {
    fetchProfessionals();
  }, [filters]);

  const fetchProfessionals = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      if (filters.specialization) params.append('specialization', filters.specialization);
      if (filters.verified) params.append('verified', filters.verified);
      
      const response = await fetch(`http://localhost:3001/api/professionals?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      setProfessionals(data.professionals || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const ProfessionalCard = ({ professional }) => (
    <div className="card fade-in">
      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
        <img 
          src={professional.avatar || '/api/placeholder/100/100'} 
          alt={professional.name}
          style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <h3 style={{ margin: 0, color: '#2c5530', fontSize: '24px' }}>
              {professional.name}
            </h3>
            {professional.verified && (
              <span style={{
                background: '#28a745',
                color: 'white',
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                ✓ Verified
              </span>
            )}
          </div>
          
          <p style={{ margin: '0 0 12px 0', color: '#667eea', fontSize: '18px', fontWeight: '600' }}>
            {professional.title}
          </p>
          
          <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>⭐</span>
              <strong>{professional.rating}</strong>
              <span style={{ color: '#666' }}>({professional.consultations} consultations)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>🎓</span>
              <span style={{ color: '#666' }}>{professional.experience} years experience</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>📍</span>
              <span style={{ color: '#666' }}>{professional.location}</span>
            </div>
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <strong style={{ color: '#495057', marginBottom: '8px', display: 'block' }}>
              Credentials:
            </strong>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {professional.credentials && professional.credentials.map((credential, index) => (
                <span 
                  key={index}
                  style={{
                    background: '#f8f9fa',
                    border: '1px solid #dee2e6',
                    color: '#495057',
                    padding: '4px 12px',
                    borderRadius: '16px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  {credential}
                </span>
              ))}
            </div>
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <strong style={{ color: '#495057', marginBottom: '8px', display: 'block' }}>
              Specializations:
            </strong>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {professional.specializations && professional.specializations.map((specialization, index) => (
                <span 
                  key={index}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '16px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  {specialization}
                </span>
              ))}
            </div>
          </div>
          
          <p style={{ margin: '0 0 16px 0', color: '#666', fontSize: '16px', lineHeight: '1.5' }}>
            {professional.bio}
          </p>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-primary">
              View Profile
            </button>
            <button className="btn btn-outline">
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ margin: 0, color: '#2c5530', fontSize: '32px' }}>🩺 Healthcare Professionals</h2>
        <div style={{ color: '#666', fontSize: '16px' }}>
          {professionals.length} professionals found
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="filter-group">
          <label>Specialization</label>
          <select 
            value={filters.specialization}
            onChange={(e) => handleFilterChange('specialization', e.target.value)}
          >
            <option value="">All Specializations</option>
            <option value="Sports Nutrition">Sports Nutrition</option>
            <option value="Weight Management">Weight Management</option>
            <option value="Metabolic Health">Metabolic Health</option>
            <option value="Detox Programs">Detox Programs</option>
            <option value="Gut Health">Gut Health</option>
            <option value="Anti-Inflammatory Nutrition">Anti-Inflammatory Nutrition</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Verification Status</label>
          <select 
            value={filters.verified}
            onChange={(e) => handleFilterChange('verified', e.target.value)}
          >
            <option value="">All Professionals</option>
            <option value="true">Verified Only</option>
          </select>
        </div>
        
        <button 
          className="btn btn-secondary"
          onClick={() => setFilters({ specialization: '', verified: '' })}
        >
          Clear Filters
        </button>
      </div>

      {/* Content */}
      {loading && <div className="loading">Loading professionals...</div>}
      
      {error && (
        <div className="error-message">
          Failed to load professionals: {error}
          <br />
          <button 
            className="btn btn-primary" 
            onClick={fetchProfessionals}
            style={{ marginTop: '12px' }}
          >
            Try Again
          </button>
        </div>
      )}
      
      {!loading && !error && professionals.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#666' }}>
          <h3>No professionals found</h3>
          <p>Try adjusting your filters or check if the server is running.</p>
        </div>
      )}
      
      {!loading && !error && professionals.length > 0 && (
        <div>
          {professionals.map(professional => (
            <ProfessionalCard key={professional.id} professional={professional} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfessionalsList;