const express = require('express');
const Joi = require('joi');
const router = express.Router();
const { optionalAuth, authorize } = require('../middleware/auth');

// Constants for better maintainability
const DIETARY_TYPES = ['Vegan', 'Gluten Free', 'Keto', 'Organic', 'Paleo', 'High Protein', 'Low Calorie'];
const ERROR_MESSAGES = {
  INVALID_PARAMS: 'Invalid search parameters',
  CATERER_NOT_FOUND: 'Caterer not found',
  SEARCH_FAILED: 'Failed to search caterers',
  DETAILS_FAILED: 'Failed to get caterer details',
  MENU_FAILED: 'Failed to get menu',
  REVIEWS_FAILED: 'Failed to get reviews'
};

// Import comprehensive mock data from shared data file
let mockCaterers;
try {
  const { mockCaterers: importedCaterers } = require('../backend/data/mockData');
  mockCaterers = importedCaterers;
  console.log('Successfully loaded enhanced mock caterers data');
} catch (error) {
  console.log('Falling back to basic mock data:', error.message);
  // Fallback basic mock data
  mockCaterers = [
    {
      id: 1,
      name: "GreenLeaf Caterers",
      description: "Specializing in fresh, organic, plant-based meals",
      rating: 4.5,
      reviewCount: 449,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
      specialties: ["Vegan", "Gluten Free", "Organic"],
      serviceArea: ["San Francisco", "Oakland", "Berkeley"],
      location: {
        address: "123 Green St, San Francisco, CA 94102",
        coordinates: { lat: 37.7749, lng: -122.4194 }
      }
    }
  ];
}

// Validation schemas - Optimized with constants
const searchSchema = Joi.object({
  location: Joi.string().trim().optional(),
  dietary: Joi.alternatives().try(
    Joi.string().valid(...DIETARY_TYPES),
    Joi.array().items(Joi.string().valid(...DIETARY_TYPES)).min(1)
  ).optional(),
  maxDistance: Joi.number().positive().max(50).default(10),
  limit: Joi.number().positive().max(50).default(20),
  page: Joi.number().positive().default(1)
});

// GET /api/caterers - Search caterers with filters
router.get('/', optionalAuth, async (req, res) => {
  try {
    // Validate query parameters
    const { error, value } = searchSchema.validate(req.query);
    if (error) {
      return res.status(400).json({
        error: 'Invalid search parameters',
        details: error.details.map(detail => detail.message)
      });
    }

    const { location, dietary, maxDistance, limit, page } = value;

    // Filter caterers based on search criteria
    let filteredCaterers = mockCaterers;

    // Filter by dietary preferences
    if (dietary) {
      const dietaryArray = Array.isArray(dietary) ? dietary : [dietary];
      if (dietaryArray.length > 0) {
        filteredCaterers = filteredCaterers.filter(caterer => 
          dietaryArray.some(diet => caterer.specialties.includes(diet))
        );
      }
    }

    // TODO: Implement location-based filtering with actual coordinates
    // if (location) {
    //   filteredCaterers = filteredCaterers.filter(caterer => 
    //     caterer.serviceArea.some(area => 
    //       area.toLowerCase().includes(location.toLowerCase())
    //     )
    //   );
    // }

    // Sort by rating (highest first)
    filteredCaterers.sort((a, b) => b.rating - a.rating);

    // Implement pagination
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedResults = filteredCaterers.slice(startIndex, endIndex);

    // Return results without sensitive data
    const results = paginatedResults.map(caterer => ({
      id: caterer.id,
      name: caterer.name,
      description: caterer.description,
      rating: caterer.rating,
      reviewCount: caterer.reviewCount,
      image: caterer.image,
      specialties: caterer.specialties,
      serviceArea: caterer.serviceArea,
      location: caterer.location
    }));

    res.json({
      caterers: results,
      pagination: {
        page,
        limit,
        total: filteredCaterers.length,
        totalPages: Math.ceil(filteredCaterers.length / limit)
      }
    });

  } catch (error) {
    console.error('Caterer search error:', error);
    res.status(500).json({ error: 'Failed to search caterers' });
  }
});

// GET /api/caterers/:id - Get caterer details and menu
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const catererId = parseInt(req.params.id);
    
    // Find caterer by ID
    const caterer = mockCaterers.find(c => c.id === catererId);
    
    if (!caterer) {
      return res.status(404).json({ 
        error: 'Caterer not found' 
      });
    }

    res.json({ caterer });

  } catch (error) {
    console.error('Get caterer error:', error);
    res.status(500).json({ error: 'Failed to get caterer details' });
  }
});

// GET /api/caterers/:id/menu - Get caterer menu
router.get('/:id/menu', optionalAuth, async (req, res) => {
  try {
    const catererId = parseInt(req.params.id);
    
    // Find caterer by ID
    const caterer = mockCaterers.find(c => c.id === catererId);
    
    if (!caterer) {
      return res.status(404).json({ 
        error: 'Caterer not found' 
      });
    }

    // Group menu items by category
    const menuByCategory = caterer.menu.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {});

    res.json({ 
      catererId,
      catererName: caterer.name,
      menu: menuByCategory
    });

  } catch (error) {
    console.error('Get menu error:', error);
    res.status(500).json({ error: 'Failed to get menu' });
  }
});

// GET /api/caterers/:id/reviews - Get caterer reviews
router.get('/:id/reviews', optionalAuth, async (req, res) => {
  try {
    const catererId = parseInt(req.params.id);
    
    // Find caterer to get their reviews
    const caterer = mockCaterers.find(c => c.id === catererId);
    
    if (!caterer) {
      return res.status(404).json({ 
        error: 'Caterer not found' 
      });
    }

    // Use reviews from mock data if available, otherwise use fallback
    const reviews = caterer.reviews || [
      {
        id: 1,
        userId: 101,
        userName: "John D.",
        rating: 5,
        comment: "Great food and service!",
        date: "2023-09-15",
        verified: true
      }
    ];

    // Calculate rating distribution from reviews
    const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      ratingCounts[review.rating] = (ratingCounts[review.rating] || 0) + 1;
    });

    // Calculate average rating
    const totalRatings = reviews.length;
    const avgRating = totalRatings > 0 
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalRatings 
      : 0;

    res.json({ 
      reviews,
      summary: {
        averageRating: parseFloat(avgRating.toFixed(1)),
        totalReviews: caterer.reviewCount || totalRatings,
        ratingDistribution: ratingCounts
      }
    });

  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ error: 'Failed to get reviews' });
  }
});

module.exports = router;