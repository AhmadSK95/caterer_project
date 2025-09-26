import React, { useState, useEffect } from 'react';
import './App.css';
import CaterersList from './components/CaterersList';
import MealPlansList from './components/MealPlansList';
import ProfessionalsList from './components/ProfessionalsList';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  const [activeTab, setActiveTab] = useState('caterers');
  const [serverStatus, setServerStatus] = useState('checking');

  useEffect(() => {
    checkServerHealth();
  }, []);

  const checkServerHealth = async () => {
    try {
      const response = await fetch('http://localhost:3001/health');
      if (response.ok) {
        setServerStatus('online');
      } else {
        setServerStatus('offline');
      }
    } catch (error) {
      setServerStatus('offline');
    }
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'caterers':
        return <CaterersList />;
      case 'meal-plans':
        return <MealPlansList />;
      case 'professionals':
        return <ProfessionalsList />;
      default:
        return <CaterersList />;
    }
  };

  return (
    <div className="App">
      <Header serverStatus={serverStatus} onRefreshStatus={checkServerHealth} />
      
      <div className="container">
        <div className="tab-navigation">
          <button 
            className={`tab-button ${activeTab === 'caterers' ? 'active' : ''}`}
            onClick={() => setActiveTab('caterers')}
          >
            🍽️ Caterers
          </button>
          <button 
            className={`tab-button ${activeTab === 'meal-plans' ? 'active' : ''}`}
            onClick={() => setActiveTab('meal-plans')}
          >
            📋 Meal Plans
          </button>
          <button 
            className={`tab-button ${activeTab === 'professionals' ? 'active' : ''}`}
            onClick={() => setActiveTab('professionals')}
          >
            🩺 Professionals
          </button>
        </div>

        <main className="main-content">
          {serverStatus === 'offline' && (
            <div className="server-warning">
              ⚠️ Server is offline. Please start the backend server first.
            </div>
          )}
          {renderActiveComponent()}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;