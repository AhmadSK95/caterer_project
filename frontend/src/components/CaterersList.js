import React, { useState, useEffect } from 'react';

const CaterersList = () => {
  const [caterers, setCaterers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    dietary: '',
    location: ''
  });

  useEffect(() => {
    fetchCaterers();
  }, [filters]);

  const fetchCaterers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      if (filters.dietary) params.append('dietary', filters.dietary);
      if (filters.location) params.append('location', filters.location);
      
      const response = await fetch(`http://localhost:3001/api/caterers?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      setCaterers(data.caterers || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const CatererCard = ({ caterer }) => (
    <div className="card fade-in">
      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
        <img 
          src={caterer.image || '/api/placeholder/100/100'} 
          alt={caterer.name}
          style={{
            width: '100px',
            height: '100px',
            borderRadius: '12px',
            objectFit: 'cover',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        />
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 12px 0', color: '#2c5530', fontSize: '24px' }}>
            {caterer.name}
          </h3>
          <p style={{ margin: '0 0 16px 0', color: '#666', fontSize: '16px', lineHeight: '1.5' }}>
            {caterer.description}
          </p>
          
          <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>⭐</span>
              <strong>{caterer.rating}</strong>
              <span style={{ color: '#666' }}>({caterer.reviewCount} reviews)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>📍</span>
              <span style={{ color: '#666' }}>
                {caterer.serviceArea ? caterer.serviceArea.join(', ') : 'N/A'}
              </span>
            </div>
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <strong style={{ color: '#495057', marginBottom: '8px', display: 'block' }}>
              Specialties:
            </strong>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {caterer.specialties && caterer.specialties.map((specialty, index) => (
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
                  {specialty}
                </span>
              ))}
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-primary">
              View Menu
            </button>
            <button className="btn btn-outline">
              View Reviews
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ margin: 0, color: '#2c5530', fontSize: '32px' }}>🍽️ Caterers</h2>
        <div style={{ color: '#666', fontSize: '16px' }}>
          {caterers.length} caterers found
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="filter-group">
          <label>Dietary Preferences</label>
          <select 
            value={filters.dietary}
            onChange={(e) => handleFilterChange('dietary', e.target.value)}
          >
            <option value="">All Dietary Types</option>
            <option value="Vegan">Vegan</option>
            <option value="Gluten Free">Gluten Free</option>
            <option value="Keto">Keto</option>
            <option value="Organic">Organic</option>
            <option value="Paleo">Paleo</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Location</label>
          <input
            type="text"
            placeholder="Enter city or area"
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
          />
        </div>
        
        <button 
          className="btn btn-secondary"
          onClick={() => setFilters({ dietary: '', location: '' })}
        >
          Clear Filters
        </button>
      </div>

      {/* Content */}
      {loading && <div className="loading">Loading caterers...</div>}
      
      {error && (
        <div className="error-message">
          Failed to load caterers: {error}
          <br />
          <button 
            className="btn btn-primary" 
            onClick={fetchCaterers}
            style={{ marginTop: '12px' }}
          >
            Try Again
          </button>
        </div>
      )}
      
      {!loading && !error && caterers.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#666' }}>
          <h3>No caterers found</h3>
          <p>Try adjusting your filters or check if the server is running.</p>
        </div>
      )}
      
      {!loading && !error && caterers.length > 0 && (
        <div>
          {caterers.map(caterer => (
            <CatererCard key={caterer.id} caterer={caterer} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CaterersList;