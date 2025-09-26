# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

**Caterer Connect** - A mobile and web application that connects users with local caterers, offering personalized meal plans and dietary-specific food options. The platform serves both consumers looking for catered meals and healthcare professionals who can recommend meal plans to their patients.

## Key Features

### Core Functionality
- **Caterer Discovery**: Location-based search with dietary filters (Vegan, Gluten Free, Keto, etc.)
- **Rating & Reviews**: Star-based rating system for caterers
- **Menu Management**: Categorized menu items with detailed descriptions
- **Meal Plan Integration**: Healthcare professional recommendations
- **Subscription Services**: Multi-day meal plans (7-Day Vegan, Detox plans, etc.)
- **User Profiles**: Separate interfaces for consumers and healthcare professionals

### Target Users
1. **Consumers**: Individuals looking for catered meals with specific dietary needs
2. **Healthcare Professionals**: Doctors/nutritionists who recommend meal plans
3. **Caterers**: Food service providers offering specialized dietary options

## Architecture Overview

### Frontend (Mobile & Web)
- **Mobile App**: React Native for iOS/Android
- **Web Dashboard**: React.js for caterer management and admin panel
- **UI Components**: Consistent design system across platforms

### Backend Services
- **API Gateway**: Express.js/Node.js REST API
- **Authentication**: JWT-based auth with role-based access (Consumer, Professional, Caterer, Admin)
- **Database**: PostgreSQL for relational data, Redis for caching
- **Search Engine**: Elasticsearch for caterer/menu search with geo-location
- **Payment Processing**: Stripe integration for subscriptions and orders

### Key Data Models
- **Users**: Consumers, Healthcare Professionals, Caterers
- **Caterers**: Profile, ratings, specialties, service areas
- **Menus**: Items, categories, dietary tags, pricing
- **Orders**: Order history, subscription management
- **Meal Plans**: Professional recommendations, subscription packages

## Development Commands

### Setup
```bash
# Clone and install dependencies
git clone <repository-url>
cd caterer_project

# Backend setup
cd backend
npm install
cp .env.example .env  # Configure database and API keys

# Frontend setup  
cd ../frontend
npm install

# Mobile app setup
cd ../mobile
npm install
cd ios && pod install  # For iOS development
```

### Development
```bash
# Start backend API
cd backend && npm run dev
# Runs on http://localhost:3000

# Start web frontend
cd frontend && npm start  
# Runs on http://localhost:3001

# Start mobile development
cd mobile && npm run ios     # iOS simulator
cd mobile && npm run android # Android emulator
```

### Database
```bash
# Run migrations
cd backend && npm run migrate

# Seed sample data
npm run seed

# Reset database
npm run db:reset
```

### Testing
```bash
# Backend tests
cd backend && npm test

# Frontend tests  
cd frontend && npm test

# Mobile tests
cd mobile && npm run test:ios
cd mobile && npm run test:android
```

## Environment Configuration

### Required Environment Variables
```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/caterer_db
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d

# External Services
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLIC_KEY=pk_test_...
GOOGLE_MAPS_API_KEY=your-google-maps-key
SENDGRID_API_KEY=your-sendgrid-key

# Search
ELASTICSEARCH_URL=http://localhost:9200
```

## API Endpoints

### Core Routes
- `GET /api/caterers` - Search caterers with filters
- `GET /api/caterers/:id` - Get caterer details and menu
- `POST /api/orders` - Place new order
- `GET /api/meal-plans` - Get available meal plans
- `POST /api/subscriptions` - Subscribe to meal plan

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

## Development Best Practices

### Code Organization
- **Modular Architecture**: Separate services for auth, orders, search, payments
- **Clean API Design**: RESTful endpoints with consistent response formats
- **Error Handling**: Standardized error responses with proper HTTP status codes
- **Data Validation**: Input validation using Joi or similar libraries

### Mobile App Considerations
- **Offline Support**: Cache caterer data for offline browsing
- **Push Notifications**: Order updates and meal plan reminders  
- **Location Services**: Accurate location-based caterer discovery
- **Performance**: Optimize image loading and API calls

### Security
- **Input Sanitization**: Prevent SQL injection and XSS attacks
- **Rate Limiting**: API rate limiting to prevent abuse
- **HTTPS Only**: All API calls must use HTTPS in production
- **Data Privacy**: Comply with food service regulations and GDPR

## Key Integrations

- **Google Maps**: Location services and address validation
- **Stripe**: Payment processing and subscription management  
- **SendGrid**: Email notifications and newsletters
- **Twilio**: SMS notifications for order updates
- **AWS S3**: Image storage for menus and caterer photos

## Deployment

### Production Environment
- **Backend**: Deploy to AWS ECS or Heroku
- **Database**: AWS RDS PostgreSQL with automated backups
- **CDN**: CloudFront for static assets
- **Mobile**: App Store and Google Play Store deployment

### Monitoring
- **Error Tracking**: Sentry for error monitoring
- **Performance**: New Relic or DataDog for performance monitoring
- **Logging**: Centralized logging with CloudWatch or Logstash