const express = require('express');
const router = express.Router();
const { optionalAuth } = require('../middleware/auth');

// Import comprehensive mock professionals data
let mockProfessionals;
try {
  const { mockProfessionals: importedProfessionals } = require('../backend/data/mockData');
  mockProfessionals = importedProfessionals;
  console.log('Successfully loaded enhanced mock professionals data');
} catch (error) {
  console.log('Falling back to basic professionals data:', error.message);
  // Fallback basic mock data
  mockProfessionals = [
    {
      id: 1,
      name: "Dr. Sarah Smith",
      title: "Registered Dietitian & Sports Nutritionist",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200",
      credentials: ["RD", "CSSD", "MS"],
      specializations: ["Sports Nutrition", "Weight Management", "Metabolic Health"],
      experience: 15,
      bio: "Dr. Smith specializes in performance nutrition for athletes and busy professionals.",
      location: "San Francisco, CA",
      rating: 4.8,
      consultations: 1200,
      verified: true
    }
  ];
}

// GET /api/professionals - Get healthcare professionals list
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { specialization, location, verified } = req.query;

    let filteredProfessionals = mockProfessionals;

    // Filter by specialization
    if (specialization) {
      filteredProfessionals = filteredProfessionals.filter(professional =>
        professional.specializations.some(spec =>
          spec.toLowerCase().includes(specialization.toLowerCase())
        )
      );
    }

    // Filter by location
    if (location) {
      filteredProfessionals = filteredProfessionals.filter(professional =>
        professional.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Filter by verification status
    if (verified === 'true') {
      filteredProfessionals = filteredProfessionals.filter(professional =>
        professional.verified === true
      );
    }

    // Sort by rating and experience
    filteredProfessionals.sort((a, b) => {
      if (b.rating !== a.rating) {
        return b.rating - a.rating;
      }
      return b.experience - a.experience;
    });

    res.json({
      professionals: filteredProfessionals,
      total: filteredProfessionals.length
    });

  } catch (error) {
    console.error('Get professionals error:', error);
    res.status(500).json({ error: 'Failed to get professionals' });
  }
});

// GET /api/professionals/:id - Get professional details
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const professionalId = parseInt(req.params.id);
    
    const professional = mockProfessionals.find(p => p.id === professionalId);
    
    if (!professional) {
      return res.status(404).json({
        error: 'Professional not found'
      });
    }

    res.json({ professional });

  } catch (error) {
    console.error('Get professional details error:', error);
    res.status(500).json({ error: 'Failed to get professional details' });
  }
});

module.exports = router;