# Installation Guide

## Prerequisites
- Node.js v14 or higher
- MongoDB (local or cloud)
- npm or yarn
- Git

## Backend Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd ecommerce-parts-store
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the `server` directory:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/techparts-ecommerce
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLIC_KEY=pk_test_your_key
```

### 4. Start MongoDB
```bash
# On Windows
net start MongoDB

# On macOS (with Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

### 5. Run Backend Server
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## Frontend Setup

### 1. Install Frontend Dependencies
```bash
cd ../client
npx create-react-app .
npm install
```

### 2. Configure Frontend
Create `.env` file in the `client` directory:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_key
```

### 3. Run Frontend Development Server
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## Running Both Together

From the root directory:
```bash
npm run dev
```

This will run both backend and frontend concurrently.

## Building for Production

### Frontend Build
```bash
cd client
npm run build
```

### Production Start
```bash
cd ..
npm start
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Try `mongosh` or `mongo` CLI to test connection

### Port Already in Use
- Change PORT in .env file
- Or kill the process using the port

### CORS Errors
- Ensure backend server is running on port 5000
- Check CORS configuration in server.js

### Stripe Errors
- Verify Stripe API keys in .env file
- Create account at https://stripe.com
