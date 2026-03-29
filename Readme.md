# Full Stack Assessment — Buyer Portal (Favourites)

## Features

* User registration and login (JWT-based authentication)
* Secure password hashing using bcrypt
* Protected routes using middleware
* User-specific favourites (add/remove properties)
* Simple dashboard with user info and favourites list

## Tech Stack

* Backend: Node.js, Express, MongoDB
* Frontend: React
* Auth: JWT

## How to Run

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Create a `.env` file (copy from `.env.example`):
   ```
   MONGO_URI=mongodb://localhost:27017/real-estate-db
   JWT_SECRET=your_secret_key_here
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the backend server:
   ```bash
   npm start
   ```
   Server will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```
   Frontend will open at http://localhost:3000

### Running Both Simultaneously
- Start backend in one terminal (port 5000)
- Start frontend in another terminal (port 3000)
- The frontend is configured to call backend at `http://localhost:5000/api`

## API Endpoints

### Auth

* POST /api/auth/register
* POST /api/auth/login

### Favourites (Protected)

* GET /api/favourites
* POST /api/favourites/:propertyId
* DELETE /api/favourites/:propertyId

## Example Flow

### 1. Register a New User
**Endpoint:** `POST /api/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
**Response:** `{ "message": "User registered" }`

### 2. Login User
**Endpoint:** `POST /api/auth/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "name": "John Doe",
    "role": "buyer"
  }
}
```

### 3. Access Dashboard
Frontend automatically stores token in localStorage and updates user info.

### 4. Fetch User's Favourites
**Endpoint:** `GET /api/favourites` (Requires JWT token in Authorization header)
**Header:** `Authorization: Bearer {token}`

### 5. Add a Property to Favourites
**Endpoint:** `POST /api/favourites/1` (propertyId = "1")
**Header:** `Authorization: Bearer {token}`
**Response:** `{ "_id": "...", "userId": "...", "propertyId": "1" }`

### 6. Remove from Favourites
**Endpoint:** `DELETE /api/favourites/1`
**Header:** `Authorization: Bearer {token}`
**Response:** `{ "message": "Removed from favourites" }`

## Security Features

* **Password Security**: Passwords are hashed using bcrypt (10 salt rounds) before storage
* **JWT Authentication**: All protected endpoints require a valid JWT token
* **User Isolation**: Users can only access and modify their own favourites (enforced via userId checks)
* **Token Expiry**: JWT tokens expire after 1 day
* **Authorization Header**: Token must be sent as `Authorization: Bearer {token}`

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (default: "buyer")
}
```

### Favourite Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to User),
  propertyId: String (required)
}
```

## Frontend Architecture

- **Pages**: Login, Register, Dashboard, Properties
- **Services**: Centralized API service with axios interceptor for JWT injection
- **Protected Routes**: Dashboard and Properties only accessible with valid token
- **State Management**: React hooks (useState, useEffect)
- **Error Handling**: Inline error messages with user-friendly feedback
- **UI Feedback**: Toast notifications for favourite actions

## Backend Architecture

- **Routes**: Auth (register/login), Favourites (CRUD with auth middleware)
- **Middleware**: Auth middleware validates JWT and attaches user info
- **Models**: User and Favourite schemas with validation
- **Error Handling**: Try-catch blocks with appropriate HTTP status codes

## Notes

* Users can only access their own favourites (enforced by userId in queries)
* Passwords are securely hashed using bcrypt (not stored in plain text)
* JWT token is stored client-side in localStorage for persistence across sessions
* API interceptor automatically includes Authorization header on all requests
* All protected endpoints require valid, non-expired JWT token
