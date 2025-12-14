# 🍬 Sweet Shop Management System

A full-stack web application built to manage sweet shop operations efficiently, including inventory tracking, user authentication, and role-based access using a modern frontend and secure backend API.

---

## ✨ Features

### 🔧 Backend
- User authentication with secure login and registration
- Sweet item management with full CRUD operations
- Inventory handling for purchasing and restocking sweets
- Role-based access control (Admin and User)
- MongoDB integration using Mongoose

### 🎨 Frontend
- React Single Page Application with TypeScript
- Clean and responsive UI using Material UI
- JWT-based authentication flow
- Role-based user interface (Admin/User)
- Works smoothly across all screen sizes

---

## ⚙️ Setup Instructions

### 🛠 Backend Setup

1. Install backend dependencies:
```bash
npm install
```

2. Configure environment variables in a `.env` file:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/sweet_management
JWT_SECRET=your_jwt_secret_key
```

3. Start the backend development server:
```bash
npm run dev
```

The backend API will be available at: **http://localhost:3000/api**

---

### 💻 Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install frontend dependencies:
```bash
npm install
```

3. Run the frontend development server:
```bash
npm start
```

The frontend application will be available at: **http://localhost:3000**

---

## 🧱 Project Architecture

```
├── frontend/                # React frontend application
│   ├── public/             # Static assets
│   └── src/                # Frontend source code
└── src/                    # Backend source code
    ├── config/             # Configuration files
    ├── controllers/        # API controllers
    ├── middleware/         # Authentication & authorization
    ├── models/             # Database models
    │   └── schemas/        # MongoDB schemas
    ├── routes/             # API routes
    ├── types/              # TypeScript types
    └── utils/              # Utility functions
```

---

## 🔗 API Endpoints

### 🔐 Authentication
- `POST /api/auth/register` – Register a new user
- `POST /api/auth/login` – Login and receive JWT token
- `GET /api/auth/profile` – Get logged-in user profile (Protected)

### 🍭 Sweets Management
- `POST /api/sweets` – Add a new sweet (Protected)
- `GET /api/sweets` – Get all sweets
- `GET /api/sweets/search` – Search sweets by name, category, or price
- `GET /api/sweets/:id` – Get sweet by ID
- `PUT /api/sweets/:id` – Update sweet details (Protected)
- `DELETE /api/sweets/:id` – Delete a sweet (Admin only)

### 📦 Inventory (Protected)
- `POST /api/sweets/:id/purchase` – Purchase sweets
- `POST /api/sweets/:id/restock` – Restock sweets (Admin only)

---

## 🧰 Technologies Used

- **Backend**: Node.js, Express.js, TypeScript, MongoDB (Mongoose)
- **Frontend**: React, TypeScript, Material UI, React Router
- **Authentication**: JWT (JSON Web Tokens)
- **Development Tools**: Nodemon, ESLint, TypeScript

---

## Screenshots 
  # Costumer Activity
  <img width="1024" height="1024" alt="ChatGPT Image Dec 14, 2025, 08_55_42 PM" src="https://github.com/user-attachments/assets/9793b3bd-5a32-4742-a873-34cb8fe6769f" />
  <img width="1024" height="1024" alt="ChatGPT Image Dec 14, 2025, 08_52_15 PM" src="https://github.com/user-attachments/assets/f77ca15e-a443-4515-9677-19b17cdc2707" />

  # Admin Portal
  <img width="1536" height="1024" alt="ChatGPT Image Dec 14, 2025, 09_05_30 PM" src="https://github.com/user-attachments/assets/ed35634c-0af4-4d09-b9e2-154c270c0e5f" />


## 📌 Notes

- Ensure MongoDB is running before starting the backend
- Environment variables must be configured correctly
- Admin-only routes are protected using role-based middleware

---

## 🚀 Future Enhancements

- Payment integration
- Sales analytics dashboard
- Order history and invoice generation
- Deployment with Docker

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

## 👨‍💻 Author

Your Name - [GitHub Profile](https://github.com/yourusername)

---

⭐ If you found this project helpful, please give it a star!
