# Task Management App

A modern, full-stack task management application built with React and Node.js. Manage your tasks efficiently with features like date filtering, search, weekly progress tracking, and more.

## 🚀 Features

### User Authentication
- User registration and login
- JWT-based authentication
- Protected routes for authenticated users
- Public routes redirect for logged-in users

### Task Management
- **Create Tasks**: Add new tasks with title, description, date, and time
- **Edit Tasks**: Update existing tasks
- **Delete Tasks**: Remove tasks with confirmation modal
- **Complete Tasks**: Toggle task completion status with checkboxes
- **Date Filtering**: View tasks by selected date (3-week calendar view)
- **Search**: Real-time search functionality with debouncing
- **Weekly Stats**: Track completed and pending tasks for the current week
- **Progress Tracking**: Visual progress bar showing weekly completion percentage

### User Interface
- Responsive design (mobile-first, 425px max-width)
- Modern UI with Tailwind CSS
- Toast notifications for user feedback
- Form validation with error messages
- Loading states for better UX
- Empty states for no tasks found

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **React Hot Toast** - Toast notifications
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
Digiaccel/
├── frontend/
│   ├── src/
│   │   ├── api/              # API service functions
│   │   │   ├── Task.js       # Task API calls
│   │   │   └── User.js       # User authentication API
│   │   ├── axiosInstance/    # Axios configuration
│   │   ├── components/       # React components
│   │   │   ├── Home/         # Home page with task list
│   │   │   ├── Landing/      # Landing page
│   │   │   ├── Login/        # Login page
│   │   │   ├── Signup/       # Registration page
│   │   │   ├── Task/         # Task creation/edit modal
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── PublicRoute.jsx
│   │   ├── context/          # React context providers
│   │   └── App.jsx           # Main app component
│   ├── package.json
│   └── README.md
│
└── backend/
    ├── src/
    │   ├── config/           # Database configuration
    │   ├── controllers/      # Route controllers
    │   ├── middleware/       # Auth middleware
    │   ├── models/           # Mongoose models
    │   ├── routes/          # API routes
    │   └── utils/            # Utility functions
    ├── server.js             # Entry point
    └── package.json
```

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `env.example`:
```bash
cp env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key_min_32_characters
JWT_EXPIRES_IN=7d
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, defaults to localhost:3000):
```env
VITE_BASE_URL=http://localhost:3000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is occupied)

## 🎯 Usage

### Getting Started

1. Start both backend and frontend servers
2. Open your browser and navigate to the frontend URL
3. Register a new account or login with existing credentials
4. Start creating and managing your tasks!

### Features Guide

- **Create Task**: Click the floating "+" button to add a new task
- **Edit Task**: Click the edit icon (pencil) next to any task
- **Delete Task**: Click the delete icon (trash) and confirm deletion
- **Complete Task**: Click the checkbox to mark tasks as complete
- **Filter by Date**: Select any date from the 3-week calendar view
- **Search**: Type in the search bar to find tasks by keyword
- **View Stats**: Check your weekly progress in the stats cards

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Tasks (Protected Routes)
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/status` - Update task status
- `GET /api/tasks/search?q=keyword` - Search tasks
- `GET /api/tasks/weeks` - Get tasks grouped by week

## 🔒 Authentication

The app uses JWT (JSON Web Tokens) for authentication. Tokens are stored in `localStorage` and automatically included in API requests via Axios interceptors.

- Protected routes require authentication
- Public routes redirect authenticated users to home
- Tokens expire after 7 days (configurable)

## 🎨 Styling

The app uses Tailwind CSS with a custom color scheme:
- Primary: `#4566EC` (Indigo blue)
- Background: `#F9FAFB` (Gray-50)
- Text: Various shades of gray

## 📱 Responsive Design

- Mobile-first approach
- Maximum width of 425px for optimal mobile experience
- Responsive breakpoints for small, medium, and large screens
- Touch-friendly interface

## 🚧 Form Validation

All forms include client-side validation:
- Required fields marked with red asterisk (*)
- Red borders for empty required fields
- Error messages displayed below fields
- Real-time error clearing on input

## 🔄 State Management

- React Context API for user state
- Local component state for UI and form data
- Optimistic UI updates for better UX

## 📝 Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## 🌟 Key Features Implementation

- **Debounced Search**: 500ms delay to optimize API calls
- **Date Filtering**: Tasks filtered by selected date
- **Weekly Stats**: Calculated from current week's tasks
- **Optimistic Updates**: UI updates immediately, reverts on error
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Loading indicators during API calls
- **Empty States**: Helpful messages when no tasks are found

## 📄 License

This project is private and proprietary.

## 👨‍💻 Development

For development, ensure both backend and frontend are running simultaneously. The frontend proxies API requests to the backend based on the `VITE_BASE_URL` environment variable.

## 🤝 Contributing

This is a private project. For questions or issues, please contact the development team.
