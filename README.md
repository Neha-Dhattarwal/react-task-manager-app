# Task Manager - Scalable Web App with Authentication & Dashboard

A modern, production-ready task management application built with React, TypeScript, TailwindCSS, and Supabase. This application demonstrates best practices in frontend-backend integration, authentication, and scalable architecture.

## 🚀 Features

### Authentication System
- **Secure User Registration & Login** - JWT-based authentication using Supabase Auth
- **Password Security** - All passwords are securely hashed and never stored in plain text
- **Session Management** - Automatic session handling with secure token storage
- **Protected Routes** - Dashboard accessible only to authenticated users

### Dashboard Features
- **User Profile Management** - View and edit profile information
- **Task CRUD Operations** - Create, Read, Update, and Delete tasks
- **Search Functionality** - Real-time search across task titles and descriptions
- **Advanced Filtering** - Filter tasks by status (Pending, In Progress, Completed) and priority (Low, Medium, High)
- **Responsive Design** - Fully responsive UI that works on desktop, tablet, and mobile devices

### Security & Best Practices
- **Row Level Security (RLS)** - Database-level security ensures users can only access their own data
- **Client-Side Validation** - Form validation for better UX
- **Server-Side Validation** - Database constraints ensure data integrity
- **Error Handling** - Comprehensive error handling throughout the application
- **Type Safety** - Full TypeScript implementation for type safety

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe code
- **Vite** - Lightning-fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Backend & Database
- **Supabase** - Backend-as-a-Service providing:
  - PostgreSQL database
  - Authentication system
  - Real-time capabilities
  - Row Level Security
  - Automatic API generation

## 📋 Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier available)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd task-manager
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

The project already includes a `.env` file with Supabase credentials. If you need to update them:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Database Setup

The database schema is already applied. The schema includes:

- **profiles table** - Stores user profile information
- **tasks table** - Stores task data with user associations
- **Row Level Security policies** - Ensures data privacy
- **Indexes** - Optimized for query performance

### 5. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📱 Application Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard view
│   ├── Login.tsx        # Login form
│   ├── Signup.tsx       # Registration form
│   ├── ProtectedRoute.tsx # Route protection
│   ├── ProfileSection.tsx # User profile display/edit
│   ├── TaskList.tsx     # Task list display
│   └── TaskForm.tsx     # Task create/edit form
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication state management
├── lib/               # Utility libraries
│   └── supabase.ts    # Supabase client & types
├── App.tsx           # Main app component
├── main.tsx          # Application entry point
└── index.css         # Global styles
```

## 🔒 Security Features

### Authentication
- JWT-based authentication
- Secure session management
- Automatic token refresh
- Protected routes on the frontend

### Database Security
- Row Level Security (RLS) policies ensure users can only access their own data
- All passwords are hashed using bcrypt (handled by Supabase)
- Database constraints prevent invalid data
- Foreign key constraints maintain data integrity

### Input Validation
- Client-side validation for immediate feedback
- Server-side validation via database constraints
- XSS protection through React's built-in escaping
- SQL injection prevention through parameterized queries

## 🎨 API Documentation

### Authentication Endpoints

All authentication is handled through Supabase Auth:

#### Sign Up
```typescript
POST /auth/v1/signup
Body: {
  email: string,
  password: string
}
```

#### Sign In
```typescript
POST /auth/v1/token?grant_type=password
Body: {
  email: string,
  password: string
}
```

#### Sign Out
```typescript
POST /auth/v1/logout
Headers: {
  Authorization: Bearer <token>
}
```

### Data Endpoints

All data operations are performed through Supabase's auto-generated REST API:

#### Get Tasks
```typescript
GET /rest/v1/tasks
Headers: {
  Authorization: Bearer <token>
}
```

#### Create Task
```typescript
POST /rest/v1/tasks
Headers: {
  Authorization: Bearer <token>
}
Body: {
  title: string,
  description?: string,
  status: 'pending' | 'in_progress' | 'completed',
  priority: 'low' | 'medium' | 'high'
}
```

#### Update Task
```typescript
PATCH /rest/v1/tasks?id=eq.<task_id>
Headers: {
  Authorization: Bearer <token>
}
Body: {
  title?: string,
  description?: string,
  status?: 'pending' | 'in_progress' | 'completed',
  priority?: 'low' | 'medium' | 'high'
}
```

#### Delete Task
```typescript
DELETE /rest/v1/tasks?id=eq.<task_id>
Headers: {
  Authorization: Bearer <token>
}
```

#### Get Profile
```typescript
GET /rest/v1/profiles?id=eq.<user_id>
Headers: {
  Authorization: Bearer <token>
}
```

#### Update Profile
```typescript
PATCH /rest/v1/profiles?id=eq.<user_id>
Headers: {
  Authorization: Bearer <token>
}
Body: {
  full_name?: string
}
```

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run TypeScript type checking
npm run typecheck

# Run ESLint
npm run lint
```

## 🚀 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## 🌐 Deployment

The application can be deployed to various platforms:

- **Vercel** - Optimal for Vite applications
- **Netlify** - Easy deployment with continuous integration
- **AWS Amplify** - Full-featured hosting
- **Cloudflare Pages** - Fast global CDN

All platforms support environment variables for Supabase configuration.

## 📈 Scalability Considerations

### Frontend Scalability

1. **Code Splitting** - Vite automatically splits code for optimal loading
2. **Component Modularity** - Each component has a single responsibility
3. **State Management** - Context API for simple, scalable state management
4. **Performance** - React best practices for optimal rendering

### Backend Scalability

1. **Supabase Infrastructure** - Built on PostgreSQL with automatic scaling
2. **Connection Pooling** - Efficient database connection management
3. **CDN Integration** - Static assets served through CDN
4. **Row Level Security** - Database-level security scales with user base

### Future Enhancements

- **Redis Caching** - Add caching layer for frequently accessed data
- **Background Jobs** - Implement job queues for async operations
- **Real-time Updates** - Utilize Supabase real-time subscriptions
- **Microservices** - Break into smaller services if needed
- **Load Balancing** - Distribute traffic across multiple instances
- **Database Replication** - Read replicas for improved read performance
- **API Rate Limiting** - Prevent abuse and ensure fair usage
- **Monitoring & Logging** - Implement comprehensive observability

## 🎯 Best Practices Implemented

1. **TypeScript** - Full type safety across the application
2. **Component Composition** - Reusable, modular components
3. **Error Boundaries** - Graceful error handling
4. **Accessibility** - Semantic HTML and ARIA labels
5. **Responsive Design** - Mobile-first approach
6. **Security First** - Multiple layers of security
7. **Clean Code** - Readable, maintainable codebase
8. **Git Workflow** - Proper version control practices

## 🐛 Troubleshooting

### Database Connection Issues
- Verify `.env` file contains correct Supabase credentials
- Check Supabase project status in dashboard
- Ensure RLS policies are properly configured

### Authentication Issues
- Clear browser cache and cookies
- Check Supabase Auth settings
- Verify email/password requirements

### Build Issues
- Delete `node_modules` and run `npm install` again
- Clear Vite cache: `rm -rf .vite`
- Ensure Node.js version is 18+

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ using React, TypeScript, TailwindCSS, and Supabase**
