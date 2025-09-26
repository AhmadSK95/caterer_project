# 🍽️ Caterer Connect

A full-stack platform connecting users with local caterers, featuring healthcare-recommended meal plans and comprehensive dietary options.

## ✨ Features

- 🍽️ **Smart Caterer Discovery**: Browse and filter caterers by dietary preferences, location, and ratings
- 📋 **Healthcare-Recommended Meal Plans**: Professionally curated meal plans with detailed nutritional information  
- 🩺 **Professional Integration**: Verified healthcare professionals can recommend personalized meal plans
- ⭐ **Reviews & Ratings**: Comprehensive review system with verified customer feedback
- 📱 **Responsive Design**: Seamless experience across desktop and mobile devices
- 🔒 **Secure Authentication**: JWT-based authentication with role-based access control
- 📊 **Rich Mock Data**: Comprehensive sample data for development and testing

## 🏗️ Architecture

```
caterer_project/
├── backend/              # Node.js Express API server
│   ├── routes/          # API endpoints (caterers, meal-plans, professionals)
│   ├── middleware/      # Authentication, security, and validation
│   ├── backend/data/    # Enhanced mock data with detailed records
│   └── server.js        # Main Express server configuration
├── frontend/            # React web application
│   ├── src/
│   │   ├── components/  # React components (Header, Lists, etc.)
│   │   └── App.js       # Main application component
│   └── public/          # Static assets and index.html
├── scripts/             # Development and deployment utilities
├── start-servers.sh     # Enhanced startup script with health checks
├── start.sh            # Simple concurrent server starter
└── package.json        # Root package management for both apps
```

## 🚀 Quick Start

### Prerequisites

- **Node.js 16+** and **npm** (or yarn)
- **Git** (optional, for cloning)
- **macOS/Linux/Windows** (tested on macOS with zsh)

### 1. Install Dependencies

```bash
# Install root dependencies (includes concurrently for parallel execution)
npm install

# Install backend dependencies
npm run install:backend

# Install frontend dependencies  
npm run install:frontend

# Or install everything at once
npm run install:all
```

### 2. Start Development Servers

**Option 1: Enhanced startup script (Recommended)**
```bash
# Make script executable and run
chmod +x start-servers.sh
./start-servers.sh
```
*Features: Progress bars, health checks, automatic browser opening, graceful shutdown*

**Option 2: Simple concurrent startup**
```bash
# Make script executable and run
chmod +x start.sh
./start.sh
```

**Option 3: Use npm scripts directly**
```bash
# Start both servers concurrently
npm run dev

# Or start individually in separate terminals
npm run dev:backend    # Backend on http://localhost:3001
npm run dev:frontend   # Frontend on http://localhost:3000
```

### 3. Access the Application

- 🌐 **Frontend Application**: http://localhost:3000
- 🔧 **Backend API**: http://localhost:3001
- 💚 **Health Check**: http://localhost:3001/health
- 📊 **API Status**: All endpoints return detailed mock data

## 📊 API Endpoints

### Caterers
- `GET /api/caterers` - List all caterers with filtering options
- `GET /api/caterers/:id` - Get detailed caterer information
- `GET /api/caterers/:id/reviews` - Get caterer reviews and ratings

### Meal Plans  
- `GET /api/meal-plans` - List available meal plans
- `GET /api/meal-plans/:id` - Get detailed meal plan information
- `POST /api/meal-plans/:id/subscribe` - Subscribe to meal plan (requires authentication)

### Healthcare Professionals
- `GET /api/professionals` - List verified healthcare professionals
- `GET /api/professionals/:id` - Get professional details and specializations

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login with JWT token
- `GET /api/auth/profile` - Get user profile (requires authentication)

### System
- `GET /health` - Server health check and status

## 🛠️ Available Scripts

### Root Level Commands
- `npm run dev` - Start both servers in development mode
- `npm run start` - Start both servers in production mode
- `npm run build` - Build frontend for production deployment
- `npm run test` - Run test suites for both applications
- `npm run status` - Check health status of both servers
- `npm run clean` - Clean all node_modules and build files
- `npm run install:all` - Install dependencies for both apps

### Backend-Specific
- `npm run dev:backend` - Start backend with nodemon hot reload
- `npm run start:backend` - Start backend in production mode
- `npm run install:backend` - Install backend dependencies only

### Frontend-Specific  
- `npm run dev:frontend` - Start React development server
- `npm run build:frontend` - Build optimized React production bundle
- `npm run install:frontend` - Install frontend dependencies only

## 🔧 Configuration

### Backend Environment Variables
Create `backend/.env` file:
```env
NODE_ENV=development
PORT=3001
JWT_SECRET=your-super-secret-key-change-in-production
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

### Frontend Configuration
- Automatically connects to backend at `http://localhost:3001`
- No additional configuration needed for development
- Production builds can be configured via environment variables

## 📱 Technology Stack

### Backend Technologies
- **Node.js & Express.js** - Server runtime and web framework
- **JWT** - Stateless authentication tokens
- **Joi** - Request validation and schema enforcement
- **bcryptjs** - Secure password hashing
- **Helmet** - Security headers and protection
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API request throttling

### Frontend Technologies
- **React 18** - Modern UI library with hooks
- **Create React App** - Zero-configuration build tooling
- **Modern CSS** - Grid, Flexbox, and custom properties
- **Fetch API** - Native HTTP client for API calls

### Development Tools
- **Concurrently** - Parallel script execution
- **Nodemon** - Automatic server restarts
- **Custom Scripts** - Enhanced development workflow

## 🧪 Testing & Quality

```bash
# Run all tests
npm run test

# Run backend tests only
npm run test:backend

# Run frontend tests only  
npm run test:frontend

# Health check both servers
npm run status
```

## 📦 Production Deployment

### Build for Production
```bash
# Build frontend assets
npm run build

# Start production servers
npm run start
```

### Docker Deployment (Coming Soon)
```bash
# Build and run with Docker Compose
docker-compose up --build
```

## 🎯 Current Status

✅ **Completed Features:**
- Full-stack application architecture
- Comprehensive backend API with authentication
- React frontend with component-based architecture
- Enhanced mock data with realistic sample records
- Development scripts with health monitoring
- Responsive design and error handling
- Security middleware and rate limiting

🚧 **In Development:**
- Database integration (PostgreSQL planned)
- Advanced search and filtering
- Payment processing integration
- Email notification system

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and test thoroughly
4. Commit changes: `git commit -m 'Add amazing feature'`
5. Push to branch: `git push origin feature/amazing-feature`
6. Open a Pull Request with detailed description

## 🚀 Roadmap

### Phase 1: Core Platform (Current)
- [x] Backend API development
- [x] Frontend React application  
- [x] Authentication system
- [x] Mock data integration

### Phase 2: Enhanced Features
- [ ] Database persistence (PostgreSQL)
- [ ] Advanced search and filtering
- [ ] Real-time notifications
- [ ] Email integration

### Phase 3: Business Features  
- [ ] Payment processing (Stripe)
- [ ] Subscription management
- [ ] Admin dashboard
- [ ] Analytics and reporting

### Phase 4: Mobile & Scaling
- [ ] Mobile app (React Native)
- [ ] Performance optimizations
- [ ] Microservices architecture
- [ ] Cloud deployment (AWS/Azure)

## 📞 Support & Contact

- **Issues**: Open a GitHub issue for bugs or feature requests
- **Email**: support@catererconnect.com (placeholder)
- **Documentation**: Check [WARP.md](./WARP.md) for detailed development notes

---

**Built with ❤️ using modern web technologies**  
*Ready for development, testing, and production deployment*
