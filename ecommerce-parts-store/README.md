# Tech Parts E-Commerce Platform

A cross-platform e-commerce website for buying and selling mobile spare parts and laptops with features for inquiries, orders, and budget quotations.

## Features

✅ **Product Catalog** - Browse mobile spare parts and laptops
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
✅ **User Authentication** - Secure login and registration
✅ **Shopping Cart** - Add/remove items, manage quantities
✅ **Order Management** - Track orders and status
✅ **Inquiries** - Submit questions about products
✅ **Budget Quotations** - Get custom quotes based on budget
✅ **Admin Dashboard** - Manage products, orders, and inquiries
✅ **Payment Integration** - Stripe payment processing
✅ **Responsive Forms** - Mobile-optimized inquiry and checkout forms

## Tech Stack

### Frontend
- **React.js** - UI components and state management
- **React Router** - Navigation and routing
- **Axios** - HTTP client
- **Tailwind CSS** - Responsive styling
- **Redux** - State management (optional)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Stripe** - Payment processing

## Project Structure

```
ecommerce-parts-store/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── App.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   └── server.js
├── README.md
└── package.json
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Backend Setup

```bash
npm install
cd server
npm install
```

Create `.env` file in server directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/techparts
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_key
```

### Frontend Setup

```bash
cd client
npx create-react-app .
npm install
```

## Running the Application

### Development Mode
```bash
npm run dev
```

This will start both backend (port 5000) and frontend (port 3000).

### Production Build
```bash
npm run build
npm start
```

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Users
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details
- `GET /api/orders/user/:userId` - Get user orders

### Inquiries
- `POST /api/inquiries` - Submit inquiry
- `GET /api/inquiries` - Get all inquiries (admin)

### Quotations
- `POST /api/quotations` - Request quotation
- `GET /api/quotations/:id` - Get quotation details

## Responsive Design

- Mobile-first approach using Tailwind CSS
- Media queries for tablet and desktop views
- Touch-friendly buttons and navigation
- Progressive Web App (PWA) ready

## License

MIT
