# ExpenseTrack — Personal Expense Tracker

A simple full-stack expense tracker: users register/login, add expenses, view totals by category, and delete entries.

**Stack:** Node.js, Express, MongoDB (Mongoose), JWT authentication, vanilla HTML/CSS/JS frontend (served by the same server — no separate frontend setup needed).

---

## Folder structure

```
ExpenseTrack/
  backend/
    config/db.js          MongoDB connection
    models/User.js         User schema (name, email, hashed password)
    models/Expense.js      Expense schema (title, amount, category, date, user)
    middleware/auth.js     JWT verification middleware
    routes/auth.js         /api/auth/register, /api/auth/login
    routes/expenses.js     /api/expenses (GET/POST/DELETE), /api/expenses/meta/summary
    public/                Frontend (index.html = login/register, dashboard.html = main app)
    server.js               Entry point
    package.json
    .env.example
```

---

## Setup & run

### 1. Install MongoDB
Use a local MongoDB install, or a free cluster from MongoDB Atlas (get a connection string).

### 2. Install dependencies
```bash
cd ExpenseTrack/backend
npm install
```

### 3. Configure environment variables
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expensetrack
JWT_SECRET=replace_with_a_long_random_string
```

### 4. Start the server
```bash
npm start
```

### 5. Open the app
Visit **http://localhost:5000** in your browser. Register a new account, then you'll land on the dashboard to add and track expenses.

---

## API reference

| Method | Endpoint | Auth required | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Create a new user, returns JWT |
| POST | `/api/auth/login` | No | Log in, returns JWT |
| GET | `/api/expenses` | Yes | List all expenses for the logged-in user |
| POST | `/api/expenses` | Yes | Add a new expense |
| DELETE | `/api/expenses/:id` | Yes | Delete an expense |
| GET | `/api/expenses/meta/summary` | Yes | Total spent + breakdown by category |

Send the JWT as a header on protected routes:
```
Authorization: Bearer <token>
```

---

## For your project report

- **5 modules**: User Registration, User Login/Auth, Add Expense, View/Delete Expenses, Category Summary Dashboard
- **Database**: 2 collections — `Users` and `Expenses` (one-to-many: one user has many expenses)
- **Future enhancements**: monthly budget limits, charts (pie/bar), CSV export, recurring expenses, multi-currency support
