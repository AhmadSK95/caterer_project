import React, { useState, useEffect } from 'react';

const MealPlansList = () => {
  const [mealPlans, setMealPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    dietary: '',
    provider: ''
  });

  useEffect(() => {
    fetchMealPlans();
  }, [filters]);

  const fetchMealPlans = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      if (filters.dietary) params.append('dietary', filters.dietary);
      if (filters.provider) params.append('provider', filters.provider);
      
      const response = await fetch(`http://localhost:3001/api/meal-plans?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      setMealPlans(data.mealPlans || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const MealPlanCard = ({ mealPlan }) => (
    <div className="card fade-in">
      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
        <img 
          src={mealPlan.image || '/api/placeholder/120/120'} 
          alt={mealPlan.name}
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '12px',
            objectFit: 'cover',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
            <h3 style={{ margin: 0, color: '#2c5530', fontSize: '24px' }}>
              {mealPlan.name}
            </h3>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#667eea' }}>
                ${mealPlan.price}
              </div>
              {mealPlan.originalPrice && mealPlan.originalPrice > mealPlan.price && (
                <div style={{ fontSize: '16px', color: '#666', textDecoration: 'line-through' }}>
                  ${mealPlan.originalPrice}
                </div>
              )}
            </div>
          </div>
          
          <p style={{ margin: '0 0 16px 0', color: '#666', fontSize: '16px', lineHeight: '1.5' }}>
            {mealPlan.description}
          </p>
          
          <div style={{ display: 'flex', gap: '24px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>⭐</span>
              <strong>{mealPlan.rating}</strong>
              <span style={{ color: '#666' }}>({mealPlan.reviewCount} reviews)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>📅</span>
              <span style={{ color: '#666' }}>{mealPlan.duration} days</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>🍽️</span>
              <span style={{ color: '#666' }}>{mealPlan.totalMeals} meals</span>
            </div>
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <strong style={{ color: '#495057', marginBottom: '8px', display: 'block' }}>
              Provider: {mealPlan.provider}
            </strong>
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <strong style={{ color: '#495057', marginBottom: '8px', display: 'block' }}>
              Dietary Tags:
            </strong>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {mealPlan.dietaryTags && mealPlan.dietaryTags.map((tag, index) => (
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
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          {mealPlan.recommendedBy && mealPlan.recommendedBy.length > 0 && (
            <div style={{ marginBottom: '16px' }}>
              <strong style={{ color: '#495057', marginBottom: '8px', display: 'block' }}>
                Recommended by:
              </strong>
              {mealPlan.recommendedBy.map((professional, index) => (
                <div key={index} style={{ 
                  background: '#f8f9fa', 
                  padding: '8px 12px', 
                  borderRadius: '6px',
                  fontSize: '14px',
                  marginBottom: '4px'
                }}>
                  <strong>{professional.professionalName}</strong> - {professional.specialization}
                  {professional.reason && (
                    <div style={{ fontStyle: 'italic', marginTop: '4px' }}>
                      "{professional.reason}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-primary">
              View Details
            </button>
            <button className="btn btn-outline">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ margin: 0, color: '#2c5530', fontSize: '32px' }}>📋 Meal Plans</h2>
        <div style={{ color: '#666', fontSize: '16px' }}>
          {mealPlans.length} meal plans found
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
            <option value="Organic">Organic</option>
            <option value="Gluten Free">Gluten Free</option>
            <option value="Keto">Keto</option>
            <option value="Paleo">Paleo</option>
            <option value="Detox">Detox</option>
            <option value="Low Calorie">Low Calorie</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Provider</label>
          <input
            type="text"
            placeholder="Enter provider name"
            value={filters.provider}
            onChange={(e) => handleFilterChange('provider', e.target.value)}
          />
        </div>
        
        <button 
          className="btn btn-secondary"
          onClick={() => setFilters({ dietary: '', provider: '' })}
        >
          Clear Filters
        </button>
      </div>

      {/* Content */}
      {loading && <div className="loading">Loading meal plans...</div>}
      
      {error && (
        <div className="error-message">
          Failed to load meal plans: {error}
          <br />
          <button 
            className="btn btn-primary" 
            onClick={fetchMealPlans}
            style={{ marginTop: '12px' }}
          >
            Try Again
          </button>
        </div>
      )}
      
      {!loading && !error && mealPlans.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#666' }}>
          <h3>No meal plans found</h3>
          <p>Try adjusting your filters or check if the server is running.</p>
        </div>
      )}
      
      {!loading && !error && mealPlans.length > 0 && (
        <div>
          {mealPlans.map(mealPlan => (
            <MealPlanCard key={mealPlan.id} mealPlan={mealPlan} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MealPlansList;