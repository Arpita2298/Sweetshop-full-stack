# 🍬 Sweet Management System - Frontend

A modern, responsive single-page application for managing sweet shop operations. Built with React, TypeScript, and Material UI to deliver an intuitive user experience for both customers and administrators.

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app) and enhanced with Material UI components for a polished, professional interface.

---

## 🚀 Available Scripts

In the project directory, you can run:

### `npm start`

Launches the application in development mode.  
Navigate to [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page automatically reloads when you make changes.  
Lint errors will appear in the console for quick debugging.

### `npm test`

Starts the test runner in interactive watch mode.  
For more details, see the [running tests documentation](https://facebook.github.io/create-react-app/docs/running-tests).

### `npm run build`

Creates an optimized production build in the `build` folder.  
React is bundled in production mode with performance optimizations applied.

The build output is minified with hashed filenames for cache busting.  
Your application is ready for deployment!

Learn more about [deployment options](https://facebook.github.io/create-react-app/docs/deployment).

### `npm run eject`

**Warning: this is a one-way operation. Once you `eject`, you cannot revert!**

If you need complete control over the build configuration, you can `eject` at any time. This removes the single build dependency and copies all configuration files (webpack, Babel, ESLint, etc.) directly into your project.

All commands except `eject` will continue to work, but they'll reference the copied scripts for customization. This step is irreversible.

You don't have to use `eject`. The default configuration works well for most small to medium projects, and you should only eject when absolutely necessary.

---

## ✨ Key Features

- **Secure Authentication**: Complete registration and login system with JWT-based authentication
- **Interactive Dashboard**: Browse all available sweets in a visually appealing, card-based layout
- **Advanced Search & Filtering**: Find sweets quickly by name, category, and price range
- **Streamlined Purchase Flow**: Intuitive checkout process for purchasing sweets
- **Admin Management Panel**: Full CRUD operations for administrators to manage inventory
- **Role-Based UI**: Tailored interface based on user role (Customer/Administrator)

---

## 📁 Project Structure

```
├── public/              # Static assets and index.html
├── src/
│   ├── components/      # Reusable React components
│   │   ├── auth/        # Login and registration forms
│   │   ├── common/      # Shared UI components
│   │   ├── layout/      # Navigation, header, footer
│   │   └── sweets/      # Sweet cards, lists, forms
│   ├── contexts/        # React Context API providers
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Top-level page components
│   ├── services/        # API integration and services
│   └── types/           # TypeScript interfaces and types
├── package.json         # Dependencies and scripts
└── tsconfig.json        # TypeScript compiler configuration
```

---

## 🔗 Backend Integration

This frontend connects to the Sweet Management System API at `http://localhost:3000/api`. 

**Important**: Ensure the backend server is running before starting the frontend application. The two applications work together to provide full functionality.

---

## 📚 Learn More

Explore these resources to deepen your understanding:

- [Create React App Documentation](https://facebook.github.io/create-react-app/docs/getting-started) - Learn about available features and configurations
- [React Documentation](https://reactjs.org/) - Master React concepts and best practices
- [Material UI Documentation](https://mui.com/) - Discover component options and customization
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - Understand TypeScript fundamentals

---

## 🛠 Technologies Used

- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe JavaScript
- **Material UI (MUI)** - Comprehensive component library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **JWT Decode** - Token parsing and validation

---

## 🔐 Environment Configuration

Create a `.env` file in the frontend directory (optional):

```env
REACT_APP_API_URL=http://localhost:3000/api
```

This allows you to customize the backend API endpoint if needed.

---

## 📝 Notes

- The application uses localStorage for JWT token persistence
- Admin features are only visible to users with admin role
- All routes except login/register require authentication
- Responsive design works seamlessly on mobile, tablet, and desktop

---

⭐ **Happy Coding!** If you encounter any issues, please check that both frontend and backend servers are running properly.