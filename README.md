# 🧖‍♀️ Spa & Salon Booking System

A full-stack single-page application (SPA) for salons and spas.  
Built with **React + React Router (frontend)** and **Laravel (backend API)**.  

Users can:
- Signup & Login  
- Browse available services  
- Book appointments  

Shop owners can:
- Manage services  
- View received appointments (accept/reject)  

Admins can:
- Manage shop owners & users  

---

## 📂 Project Structure
```
spa-salon/
├── frontend/   # React + React Router + Tailwind frontend
│   ├── src/
│   │   ├── components/   # Navbar, AuthContext, etc.
│   │   ├── pages/        # Login, Signup, Home, Services, Dashboard
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── api/       # Laravel backend (API only, no Blade views)
│   ├── app/
│   ├── routes/api.php    # API endpoints for auth, services, appointments
│   ├── database/migrations/
│   └── composer.json
│
└── README.md
```

---

## 🚀 Getting Started

### 1️⃣ Frontend (React + React Router)
```bash
cd frontend
npm install
npm run dev
```

- App will start at [http://localhost:5173](http://localhost:5173) (Vite default).  
- Uses `AuthContext` + `localStorage` for authentication.  
- `react-hot-toast` for notifications.  
- TailwindCSS for styling.  

---

### 2️⃣ Backend (Laravel API)
```bash
cd api
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

- API runs at [http://localhost:8000](http://localhost:8000)  
- Main routes in `routes/api.php`:
  - `POST /api/login`
  - `POST /api/signup`
  - `GET /api/services`
  - `POST /api/appointments`
  - `GET /api/appointments/received` (shop owners)
  - `GET /api/appointments/sent` (users)

---

## 🔑 Authentication
- JWT-based authentication (token stored in `localStorage` as `authToken`).  
- `AuthContext` manages login/logout state in React.  
- Navbar updates dynamically based on user role:  
  - **Guest** → Login & Signup buttons  
  - **User** → Services + My Appointments  
  - **Shop Owner** → Services + Appointments (Received/Sent tabs)  
  - **Admin** → Dashboard + Manage users  

---

## 🛠 Tech Stack
- **Frontend**: React, React Router, TailwindCSS, React Hot Toast  
- **Backend**: Laravel, Sanctum (or JWT for auth), MySQL/Postgres  
- **Build Tools**: Vite, Composer  

---

## 📌 Features Roadmap
- [x] User Signup/Login  
- [x] Book Appointments  
- [x] Shop Owner: Accept/Reject appointments  
- [x] Admin Dashboard  
- [ ] Email/Push Notifications  
- [ ] Payment Gateway Integration  

---

## 👨‍💻 Development Notes
- Keep **frontend** and **api** running simultaneously.  
- Update `.env` in Laravel to allow CORS for the frontend. Example:
  ```
  FRONTEND_URL=http://localhost:5173
  ```
- Protect routes in Laravel with auth middleware (`auth:sanctum` or JWT).  
- In React, use `useAuth()` to get current user and token.  

---

## 🧪 Testing
### Frontend
```bash
cd frontend
npm test
```

### Backend
```bash
cd api
php artisan test
```

---

## 📄 License
MIT License © 2025
