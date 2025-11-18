# React E-Commerce Technical Assessment

Full-stack e-commerce application with React frontend and Node.js backend.

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Running the Application

#### 1. Start Backend Server

```bash
cd backend
npm install
npm start
```

Backend runs on **http://localhost:3000**

#### 2. Start Frontend Development Server

Open a **new terminal** window:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:5173**

### ⚠️ Important

**Both servers must be running simultaneously:**

- Backend (Port 3000): API server with mock data
- Frontend (Port 5173): React application

## 🔐 Test Credentials

```
Email: john.doe@example.com
Password: password123
```

## 📁 Project Structure

```
react-technical-assessment/
├── backend/                 # Node.js Express API
│   ├── src/
│   │   ├── controllers/    # API controllers
│   │   ├── middleware/     # Auth middleware
│   │   ├── routes/         # API routes
│   │   └── mockData.js     # Mock database
│   ├── server.js          # Server entry point
│   └── README.md          # Backend documentation
│
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API services
│   │   ├── stores/        # Zustand stores
│   │   └── App.jsx        # Main app component
│   ├── package.json
│   └── README.md          # Frontend documentation
│
└── ASSESSMENT.md          # Original requirements
```

## 🛠️ Tech Stack

### Frontend

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **React Router DOM** - Client-side routing
- **Zustand** - State management with persistence
- **Axios** - HTTP client with interceptors
- **Tailwind CSS** - Utility-first CSS framework
- **React Hot Toast** - Toast notifications
- **Custom Hooks** - Reusable business logic pattern

### Backend

- Node.js
- Express.js
- JWT Authentication
- Mock Data (In-memory database)

## ✅ Implemented Features

### Authentication

- ✅ Login with JWT
- ✅ Protected routes
- ✅ Token persistence
- ✅ Auto logout on 401

### Products

- ✅ Product listing with pagination
- ✅ Product details
- ✅ Category filtering
- ✅ Search functionality
- ✅ Sort by price, name, rating

### Shopping Cart

- ✅ Add/Remove items
- ✅ Update quantities
- ✅ Guest cart (localStorage)
- ✅ Authenticated cart (API)
- ✅ Cart badge counter

### Checkout & Orders

- ✅ Checkout form
- ✅ Place order
- ✅ Order history
- ✅ Order details with tracking

### UI/UX

- ✅ Fully responsive design
- ✅ Mobile hamburger menu
- ✅ Loading states
- ✅ Toast notifications
- ✅ Error handling

### Architecture

- ✅ Custom hooks pattern
- ✅ Separation of concerns
- ✅ Reusable business logic
- ✅ Clean component structure
- ✅ Performance optimized

## 📖 Documentation

- Frontend details: See `frontend/README.md`
- Backend API: See `backend/README.md`
- Requirements: See `ASSESSMENT.md`

## 🎯 User Flow

1. **Guest User**

   - Browse products
   - View product details
   - Must login to add to cart

2. **Authenticated User**
   - Browse products
   - Add products to cart
   - Update cart quantities
   - Checkout
   - View order history

## 🧪 Testing

### Manual Testing Steps

1. Start both backend and frontend servers
2. Open http://localhost:5173
3. Login with test credentials
4. Browse products and test filters
5. Add items to cart
6. Complete checkout process
7. View order history

## 🐛 Troubleshooting

### Port Already in Use

**Backend (Port 3000):**

```bash
# Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Frontend (Port 5173):**

```bash
# Kill process on port 5173 (Mac/Linux)
lsof -ti:5173 | xargs kill -9

# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### API Connection Issues

- Ensure backend is running on port 3000
- Check `frontend/src/services/api.js` for correct base URL
- Check browser console for CORS errors

### Cart Not Loading After Login

- Clear browser localStorage
- Restart both servers
- Login again

## 📝 Notes

- This is a development environment with mock data
- No real database - data resets on server restart
- JWT tokens are simplified for demonstration
- Images use placeholders (may be blocked by some networks)

## 🚀 Production Deployment

### Backend

```bash
cd backend
npm install --production
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run build
npm run preview
```

Or deploy `dist/` folder to static hosting (Vercel, Netlify, etc.)

---

**Built with ❤️ for Technical Assessment**
