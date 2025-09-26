// Mock data for Caterer Connect platform

const mockCaterers = [
  {
    id: 1,
    name: "GreenLeaf Caterers",
    slug: "greenleaf-caterers",
    description: "Specializing in fresh, organic, plant-based meals with locally sourced ingredients. Perfect for health-conscious individuals and corporate events.",
    longDescription: "GreenLeaf Caterers has been serving the Bay Area for over 8 years with a commitment to sustainable, organic, and delicious plant-based cuisine. Our team of certified nutritionists and chefs work together to create meals that are both healthy and satisfying.",
    rating: 4.5,
    reviewCount: 449,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
    coverImage: "https://images.unsplash.com/photo-1543353071-10c8c4ddc0b4?w=800",
    specialties: ["Vegan", "Gluten Free", "Organic", "Keto-Friendly"],
    serviceArea: ["San Francisco", "Oakland", "Berkeley", "Palo Alto"],
    location: {
      address: "123 Green St, San Francisco, CA 94102",
      coordinates: { lat: 37.7749, lng: -122.4194 },
      phone: "(415) 555-0123",
      email: "info@greenleafcatering.com"
    },
    hours: {
      monday: "8:00 AM - 8:00 PM",
      tuesday: "8:00 AM - 8:00 PM",
      wednesday: "8:00 AM - 8:00 PM",
      thursday: "8:00 AM - 8:00 PM",
      friday: "8:00 AM - 9:00 PM",
      saturday: "9:00 AM - 9:00 PM",
      sunday: "9:00 AM - 7:00 PM"
    },
    priceRange: "$$",
    minOrder: 50,
    deliveryFee: 12.99,
    estimatedDelivery: "45-60 mins",
    features: ["Online Ordering", "Catering", "Meal Plans", "Corporate Events"],
    menu: [
      { 
        id: 101, 
        category: "SALADS", 
        name: "Buddha Bowl Supreme", 
        description: "Quinoa, roasted sweet potato, avocado, chickpeas, kale, tahini dressing",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300",
        dietaryTags: ["Vegan", "Gluten Free", "High Protein"],
        calories: 520,
        prepTime: 15,
        popular: true
      },
      { 
        id: 102, 
        category: "MAINS", 
        name: "Lentil Curry Bowl", 
        description: "Red lentils in coconut curry sauce, jasmine rice, seasonal vegetables, naan bread",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300",
        dietaryTags: ["Vegan", "Gluten Free", "Spicy"],
        calories: 480,
        prepTime: 20
      },
      { 
        id: 103, 
        category: "SNACKS", 
        name: "Energy Bites Trio", 
        description: "Date-almond, cacao-coconut, and matcha-pistachio energy balls",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300",
        dietaryTags: ["Vegan", "Raw", "No Added Sugar"],
        calories: 180,
        prepTime: 5
      }
    ],
    reviews: [
      {
        id: 1,
        userId: 101,
        userName: "Sarah M.",
        userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
        rating: 5,
        comment: "Amazing vegan options! The Buddha Bowl was incredible and kept me full all afternoon. Will definitely order again.",
        date: "2023-09-15",
        verified: true,
        helpful: 23,
        orderItems: ["Buddha Bowl Supreme"]
      },
      {
        id: 2,
        userId: 102,
        userName: "Dr. Johnson",
        userAvatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100",
        rating: 5,
        comment: "Perfect for my patients who need specialized dietary meals. Great quality and portion sizes.",
        date: "2023-09-10",
        verified: true,
        helpful: 18,
        orderItems: ["Lentil Curry Bowl"]
      },
      {
        id: 3,
        userId: 103,
        userName: "Mike Chen",
        userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
        rating: 4,
        comment: "Good food, though delivery took a bit longer than expected. Flavors were great!",
        date: "2023-09-08",
        verified: true,
        helpful: 12,
        orderItems: ["Buddha Bowl Supreme", "Energy Bites Trio"]
      }
    ]
  },
  {
    id: 2,
    name: "FreshBites Catering",
    slug: "freshbites-catering",
    description: "Farm-to-table catering with customizable meal plans for corporate events and personal dining.",
    longDescription: "FreshBites Catering connects you with local farms to provide the freshest ingredients for your meals. We specialize in customizable options for dietary restrictions and preferences.",
    rating: 4.2,
    reviewCount: 287,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
    coverImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
    specialties: ["Farm-to-Table", "Customizable", "Keto", "Paleo"],
    serviceArea: ["San Francisco", "Palo Alto", "Mountain View"],
    location: {
      address: "456 Fresh Ave, Palo Alto, CA 94301",
      coordinates: { lat: 37.7849, lng: -122.4094 },
      phone: "(650) 555-0456",
      email: "orders@freshbitescatering.com"
    },
    hours: {
      monday: "7:00 AM - 9:00 PM",
      tuesday: "7:00 AM - 9:00 PM",
      wednesday: "7:00 AM - 9:00 PM",
      thursday: "7:00 AM - 9:00 PM",
      friday: "7:00 AM - 10:00 PM",
      saturday: "8:00 AM - 10:00 PM",
      sunday: "8:00 AM - 8:00 PM"
    },
    priceRange: "$$$",
    minOrder: 75,
    deliveryFee: 15.99,
    estimatedDelivery: "35-50 mins",
    features: ["Custom Menus", "Corporate Catering", "Dietary Consultations"],
    menu: [
      { 
        id: 201, 
        category: "KETO", 
        name: "Keto Power Bowl", 
        description: "Grilled chicken thigh, avocado, mixed greens, bacon bits, olive oil dressing",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1546554137-f86b9593a222?w=300",
        dietaryTags: ["Keto", "Gluten Free", "High Fat"],
        calories: 650,
        prepTime: 18,
        popular: true
      },
      { 
        id: 202, 
        category: "PALEO", 
        name: "Grass-Fed Beef Bowl", 
        description: "Grass-fed beef, roasted vegetables, sweet potato mash, herb butter",
        price: 22.99,
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300",
        dietaryTags: ["Paleo", "Gluten Free", "High Protein"],
        calories: 580,
        prepTime: 25
      }
    ],
    reviews: [
      {
        id: 4,
        userId: 104,
        userName: "Jennifer L.",
        userAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5ad?w=100",
        rating: 4,
        comment: "Love the customization options! They accommodated all my dietary needs perfectly.",
        date: "2023-09-12",
        verified: true,
        helpful: 15,
        orderItems: ["Keto Power Bowl"]
      }
    ]
  },
  {
    id: 3,
    name: "Urban Eats",
    slug: "urban-eats",
    description: "Modern urban cuisine for busy professionals with quick, healthy meal options.",
    longDescription: "Urban Eats understands the fast-paced lifestyle of city professionals. We provide nutritious, delicious meals that fit your busy schedule without compromising on quality.",
    rating: 4.0,
    reviewCount: 156,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400",
    coverImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    specialties: ["Quick Service", "Professional", "Balanced", "High Protein"],
    serviceArea: ["San Francisco", "San Jose", "Oakland"],
    location: {
      address: "789 Urban Blvd, San Francisco, CA 94105",
      coordinates: { lat: 37.7949, lng: -122.3994 },
      phone: "(415) 555-0789",
      email: "hello@urbaneats.com"
    },
    hours: {
      monday: "6:00 AM - 10:00 PM",
      tuesday: "6:00 AM - 10:00 PM",
      wednesday: "6:00 AM - 10:00 PM",
      thursday: "6:00 AM - 10:00 PM",
      friday: "6:00 AM - 11:00 PM",
      saturday: "7:00 AM - 11:00 PM",
      sunday: "7:00 AM - 9:00 PM"
    },
    priceRange: "$$",
    minOrder: 40,
    deliveryFee: 9.99,
    estimatedDelivery: "25-35 mins",
    features: ["Express Delivery", "Lunch Specials", "Corporate Accounts"],
    menu: [
      { 
        id: 301, 
        category: "PROTEIN", 
        name: "Grilled Salmon Power Bowl", 
        description: "Atlantic salmon, quinoa, steamed broccoli, cherry tomatoes, lemon herb sauce",
        price: 22.99,
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300",
        dietaryTags: ["High Protein", "Gluten Free", "Omega-3"],
        calories: 520,
        prepTime: 20,
        popular: true
      },
      { 
        id: 302, 
        category: "WRAPS", 
        name: "Turkey Club Wrap", 
        description: "Roasted turkey, bacon, lettuce, tomato, avocado, chipotle mayo, whole wheat wrap",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300",
        dietaryTags: ["High Protein", "Quick Prep"],
        calories: 440,
        prepTime: 8
      }
    ],
    reviews: [
      {
        id: 5,
        userId: 105,
        userName: "David R.",
        userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
        rating: 4,
        comment: "Perfect for my lunch breaks. Fast delivery and consistently good quality.",
        date: "2023-09-14",
        verified: true,
        helpful: 9,
        orderItems: ["Grilled Salmon Power Bowl"]
      }
    ]
  }
];

const mockMealPlans = [
  {
    id: 1,
    name: "7-Day Vegan Reset",
    slug: "7-day-vegan-reset",
    provider: "GreenLeaf Caterers",
    providerId: 1,
    description: "Complete 7-day vegan meal plan with breakfast, lunch, and dinner designed for detox and energy boost.",
    longDescription: "Our signature 7-day vegan reset program combines nutrient-dense whole foods with delicious flavors. Each meal is carefully crafted by our nutritionists to ensure you get all essential nutrients while enjoying every bite.",
    duration: 7,
    mealsPerDay: 3,
    totalMeals: 21,
    price: 129.99,
    originalPrice: 159.99,
    discount: 19,
    rating: 4.3,
    reviewCount: 89,
    dietaryTags: ["Vegan", "Organic", "Gluten Free", "High Fiber"],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
    features: ["Nutritionist Designed", "Organic Ingredients", "Recipe Cards Included", "24/7 Support"],
    benefits: ["Increased Energy", "Better Digestion", "Weight Management", "Improved Skin"],
    recommendedBy: [
      {
        professionalId: 1,
        professionalName: "Dr. Smith",
        professionalAvatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100",
        specialization: "Nutritionist",
        credentials: "RD, MS",
        reason: "Excellent for detox and sustainable weight management. The meal variety keeps clients engaged throughout the program.",
        yearsExperience: 12
      }
    ],
    sampleMeals: [
      {
        day: 1,
        breakfast: {
          name: "Green Smoothie Bowl",
          description: "Spinach, banana, mango, chia seeds, coconut flakes",
          image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=300",
          calories: 320
        },
        lunch: {
          name: "Quinoa Buddha Bowl",
          description: "Rainbow vegetables, hemp seeds, tahini dressing",
          image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300",
          calories: 480
        },
        dinner: {
          name: "Lentil Curry with Brown Rice",
          description: "Red lentils, coconut milk, aromatic spices",
          image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300",
          calories: 420
        }
      }
    ],
    nutritionalInfo: {
      avgCaloriesPerDay: 1820,
      macros: {
        protein: "18%",
        carbs: "52%",
        fat: "30%"
      },
      fiber: "45g",
      sugar: "< 25g"
    }
  },
  {
    id: 2,
    name: "Detox Lite Program",
    slug: "detox-lite-program",
    provider: "PrimaBites Catering",
    providerId: 4,
    description: "Light 5-day detox plan focused on cleansing and energy with anti-inflammatory foods.",
    longDescription: "Our gentle detox program helps reset your system without extreme restrictions. Focus on whole foods, hydration, and gentle cleansing.",
    duration: 5,
    mealsPerDay: 2,
    totalMeals: 10,
    price: 89.99,
    originalPrice: 109.99,
    discount: 18,
    rating: 4.1,
    reviewCount: 56,
    dietaryTags: ["Detox", "Low Calorie", "Organic", "Anti-Inflammatory"],
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
    features: ["Gentle Cleansing", "Hydration Focus", "Anti-Inflammatory", "Tea Blends Included"],
    benefits: ["Reduced Bloating", "Improved Energy", "Better Sleep", "Mental Clarity"],
    recommendedBy: [
      {
        professionalId: 2,
        professionalName: "Dr. Wilson",
        professionalAvatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=100",
        specialization: "Wellness Coach",
        credentials: "NHC, CPT",
        reason: "Perfect for metabolic reset and reducing inflammation. Great starting point for lifestyle changes.",
        yearsExperience: 8
      }
    ],
    sampleMeals: [
      {
        day: 1,
        lunch: {
          name: "Green Detox Soup",
          description: "Broccoli, spinach, celery, ginger, coconut broth",
          image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300",
          calories: 180
        },
        dinner: {
          name: "Cucumber Mint Salad",
          description: "Fresh cucumber, mint, lemon vinaigrette",
          image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300",
          calories: 150
        }
      }
    ],
    nutritionalInfo: {
      avgCaloriesPerDay: 1200,
      macros: {
        protein: "15%",
        carbs: "60%",
        fat: "25%"
      },
      fiber: "35g",
      sugar: "< 20g"
    }
  },
  {
    id: 3,
    name: "Professional Power Plan",
    slug: "professional-power-plan",
    provider: "Urban Eats",
    providerId: 3,
    description: "14-day balanced nutrition plan designed for busy professionals maintaining an active lifestyle.",
    longDescription: "Designed for the modern professional who needs sustained energy throughout busy days. High-protein, nutrient-dense meals that fuel performance.",
    duration: 14,
    mealsPerDay: 2,
    totalMeals: 28,
    price: 189.99,
    originalPrice: 229.99,
    discount: 17,
    rating: 4.0,
    reviewCount: 73,
    dietaryTags: ["Balanced", "High Protein", "Professional", "Energy Boosting"],
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400",
    features: ["High Protein", "Sustained Energy", "Professional Portions", "Flexible Delivery"],
    benefits: ["Sustained Energy", "Muscle Maintenance", "Mental Focus", "Time Savings"],
    recommendedBy: [
      {
        professionalId: 1,
        professionalName: "Dr. Smith",
        professionalAvatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100",
        specialization: "Sports Nutritionist",
        credentials: "RD, CSSD",
        reason: "Perfect for busy professionals maintaining active lifestyle. Balanced macros support both mental and physical performance.",
        yearsExperience: 15
      }
    ],
    sampleMeals: [
      {
        day: 1,
        lunch: {
          name: "Power Protein Bowl",
          description: "Grilled chicken, quinoa, roasted vegetables",
          image: "https://images.unsplash.com/photo-1546554137-f86b9593a222?w=300",
          calories: 520
        },
        dinner: {
          name: "Salmon & Sweet Potato",
          description: "Grilled salmon, roasted sweet potato, asparagus",
          image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300",
          calories: 480
        }
      }
    ],
    nutritionalInfo: {
      avgCaloriesPerDay: 1600,
      macros: {
        protein: "30%",
        carbs: "40%",
        fat: "30%"
      },
      fiber: "30g",
      sugar: "< 30g"
    }
  }
];

const mockProfessionals = [
  {
    id: 1,
    name: "Dr. Sarah Smith",
    title: "Registered Dietitian & Sports Nutritionist",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200",
    credentials: ["RD", "CSSD", "MS"],
    specializations: ["Sports Nutrition", "Weight Management", "Metabolic Health"],
    experience: 15,
    bio: "Dr. Smith specializes in performance nutrition for athletes and busy professionals. She has worked with Olympic athletes and corporate wellness programs.",
    location: "San Francisco, CA",
    rating: 4.8,
    consultations: 1200,
    verified: true
  },
  {
    id: 2,
    name: "Dr. Michael Wilson",
    title: "Wellness Coach & Holistic Nutritionist",
    avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200",
    credentials: ["NHC", "CPT", "PhD"],
    specializations: ["Detox Programs", "Gut Health", "Anti-Inflammatory Nutrition"],
    experience: 8,
    bio: "Dr. Wilson takes a holistic approach to nutrition, focusing on the connection between gut health and overall wellness.",
    location: "Palo Alto, CA",
    rating: 4.6,
    consultations: 850,
    verified: true
  }
];

module.exports = {
  mockCaterers,
  mockMealPlans,
  mockProfessionals
};