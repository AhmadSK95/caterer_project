const express = require('express');
const Joi = require('joi');
const router = express.Router();
const { optionalAuth, auth } = require('../middleware/auth');

// Constants
const DIETARY_FILTERS = ['Vegan', 'Organic', 'Gluten Free', 'Keto', 'Paleo', 'Detox', 'Low Calorie', 'High Protein'];
const ERROR_MESSAGES = {
  PLAN_NOT_FOUND: 'Meal plan not found',
  FETCH_FAILED: 'Failed to get meal plans',
  DETAILS_FAILED: 'Failed to get meal plan details',
  SUBSCRIPTION_FAILED: 'Failed to subscribe to meal plan'
};

// Validation schemas
const subscriptionSchema = Joi.object({
  startDate: Joi.date().iso().min('now').optional(),
  deliveryAddress: Joi.object({
    street: Joi.string().required(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    zipCode: Joi.string().pattern(/^\d{5}(-\d{4})?$/).required(),
    instructions: Joi.string().max(500).optional()
  }).required(),
  specialInstructions: Joi.string().max(1000).optional()
});

// Import comprehensive mock data from shared data file
let mockMealPlans;
try {
  const { mockMealPlans: importedMealPlans } = require('../backend/data/mockData');
  mockMealPlans = importedMealPlans;
  console.log('Successfully loaded enhanced mock meal plans data');
} catch (error) {
  console.log('Falling back to basic meal plans data:', error.message);
  // Fallback basic mock data
  mockMealPlans = [
    {
      id: 1,
      name: "7-Day Vegan Reset",
      provider: "GreenLeaf Caterers",
      providerId: 1,
      description: "Complete 7-day vegan meal plan with breakfast, lunch, and dinner designed for detox and energy boost.",
      duration: 7,
      mealsPerDay: 3,
      totalMeals: 21,
      price: 129.99,
      rating: 4.3,
      dietaryTags: ["Vegan", "Organic", "Gluten Free"],
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
      recommendedBy: [
        {
          professionalId: 1,
          professionalName: "Dr. Smith",
          specialization: "Nutritionist",
          reason: "Excellent for detox and sustainable weight management."
        }
      ]
    }
  ];
}

// GET /api/meal-plans - Get available meal plans
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { dietary, provider, professional } = req.query;

    let filteredPlans = mockMealPlans;

    // Filter by dietary preferences
    if (dietary) {
      const dietaryArray = Array.isArray(dietary) ? dietary : [dietary];
      filteredPlans = filteredPlans.filter(plan =>
        dietaryArray.some(diet => plan.dietaryTags.includes(diet))
      );
    }

    // Filter by provider
    if (provider) {
      filteredPlans = filteredPlans.filter(plan =>
        plan.provider.toLowerCase().includes(provider.toLowerCase())
      );
    }

    // Filter by recommending professional
    if (professional) {
      filteredPlans = filteredPlans.filter(plan =>
        plan.recommendedBy.some(rec =>
          rec.professionalName.toLowerCase().includes(professional.toLowerCase())
        )
      );
    }

    // Sort by rating (highest first)
    filteredPlans.sort((a, b) => b.rating - a.rating);

    res.json({
      mealPlans: filteredPlans,
      total: filteredPlans.length
    });

  } catch (error) {
    console.error('Get meal plans error:', error);
    res.status(500).json({ error: 'Failed to get meal plans' });
  }
});

// GET /api/meal-plans/:id - Get meal plan details
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const mealPlanId = parseInt(req.params.id);
    
    const mealPlan = mockMealPlans.find(plan => plan.id === mealPlanId);
    
    if (!mealPlan) {
      return res.status(404).json({
        error: 'Meal plan not found'
      });
    }

    // Use sample meals and nutritional info from mock data if available
    const detailedPlan = {
      ...mealPlan,
      meals: mealPlan.sampleMeals || [
        {
          day: 1,
          breakfast: "Green Smoothie Bowl",
          lunch: "Quinoa Buddha Bowl",
          dinner: "Lentil Curry with Brown Rice"
        },
        {
          day: 2,
          breakfast: "Overnight Oats with Berries",
          lunch: "Chickpea Salad Wrap",
          dinner: "Stuffed Bell Peppers"
        }
        // ... more days would be added
      ],
      nutritionalInfo: mealPlan.nutritionalInfo || {
        avgCaloriesPerDay: 1800,
        protein: "15-20%",
        carbs: "45-50%",
        fat: "30-35%"
      }
    };

    res.json({ mealPlan: detailedPlan });

  } catch (error) {
    console.error('Get meal plan details error:', error);
    res.status(500).json({ error: 'Failed to get meal plan details' });
  }
});

// POST /api/meal-plans/:id/subscribe - Subscribe to meal plan
router.post('/:id/subscribe', auth, async (req, res) => {
  try {
    const mealPlanId = parseInt(req.params.id);
    const { startDate, deliveryAddress, specialInstructions } = req.body;

    const mealPlan = mockMealPlans.find(plan => plan.id === mealPlanId);
    
    if (!mealPlan) {
      return res.status(404).json({
        error: 'Meal plan not found'
      });
    }

    // TODO: Process subscription, payment, and scheduling
    const subscription = {
      id: Date.now(), // Mock subscription ID
      userId: req.userId,
      mealPlanId: mealPlanId,
      startDate: startDate || new Date().toISOString().split('T')[0],
      status: 'active',
      deliveryAddress,
      specialInstructions,
      totalAmount: mealPlan.price,
      createdAt: new Date().toISOString()
    };

    res.status(201).json({
      message: 'Successfully subscribed to meal plan',
      subscription,
      nextDelivery: startDate || new Date().toISOString().split('T')[0]
    });

  } catch (error) {
    console.error('Subscribe to meal plan error:', error);
    res.status(500).json({ error: 'Failed to subscribe to meal plan' });
  }
});

// GET /api/meal-plans/professional/:professionalId - Get meal plans recommended by a professional
router.get('/professional/:professionalId', optionalAuth, async (req, res) => {
  try {
    const professionalId = parseInt(req.params.professionalId);

    const recommendedPlans = mockMealPlans.filter(plan =>
      plan.recommendedBy.some(rec => rec.professionalId === professionalId)
    );

    res.json({
      professionalId,
      recommendedMealPlans: recommendedPlans,
      total: recommendedPlans.length
    });

  } catch (error) {
    console.error('Get professional meal plans error:', error);
    res.status(500).json({ error: 'Failed to get professional recommendations' });
  }
});

module.exports = router;