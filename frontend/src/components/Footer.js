import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #2c5530 0%, #4a7c59 100%)',
      color: 'white',
      padding: '40px 0 20px 0',
      marginTop: '60px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '30px'
        }}>
          <div>
            <h3 style={{ margin: '0 0 20px 0', fontSize: '24px' }}>
              🍽️ Caterer Connect
            </h3>
            <p style={{ margin: '0 0 16px 0', opacity: 0.9, lineHeight: '1.6' }}>
              Connecting you with amazing caterers and healthcare-recommended meal plans 
              for a healthier, more convenient dining experience.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}>
                📧
              </div>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}>
                📱
              </div>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}>
                🐦
              </div>
            </div>
          </div>
          
          <div>
            <h4 style={{ margin: '0 0 20px 0', fontSize: '18px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['Browse Caterers', 'Meal Plans', 'Healthcare Partners', 'About Us', 'Contact'].map((link, index) => (
                <li key={index} style={{ marginBottom: '12px' }}>
                  <a href="#" style={{
                    color: 'white',
                    textDecoration: 'none',
                    opacity: 0.9,
                    transition: 'opacity 0.3s ease'
                  }}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 style={{ margin: '0 0 20px 0', fontSize: '18px' }}>Features</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['Smart Search', 'Dietary Filters', 'Professional Recommendations', 'Reviews & Ratings', 'Mobile App'].map((feature, index) => (
                <li key={index} style={{ marginBottom: '12px' }}>
                  <div style={{
                    color: 'white',
                    opacity: 0.9,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <span style={{ color: '#a8d8a8' }}>✓</span>
                    {feature}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 style={{ margin: '0 0 20px 0', fontSize: '18px' }}>API Status</h4>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '16px',
              borderRadius: '8px',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#28a745'
                }} />
                <span style={{ fontSize: '14px' }}>Backend API</span>
              </div>
              <div style={{ fontSize: '12px', opacity: 0.8 }}>
                Serving comprehensive data for caterers, meal plans, and healthcare professionals
              </div>
            </div>
          </div>
        </div>
        
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.2)',
          paddingTop: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div style={{ opacity: 0.8, fontSize: '14px' }}>
            © 2024 Caterer Connect. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '24px', fontSize: '14px' }}>
            <a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>
              Privacy Policy
            </a>
            <a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>
              Terms of Service
            </a>
            <a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.8 }}>
              API Documentation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;