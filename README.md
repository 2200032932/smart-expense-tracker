#  Smart Expense Tracker

A lightweight **expense management application** built with **FastAPI** that helps users track, manage, and analyze daily expenses. The application provides a simple web interface to add, edit, delete, filter, and visualize expenses.

🌐 **Live Demo:**
https://smart-expense-tracker-pb1t.onrender.com/

---

# ✨ Features

* ➕ Add new expenses
* 📋 View all expenses
* ✏️ Edit existing expenses
* 🗑️ Delete expenses
* ✅ Mark expenses as completed
* 🔍 Filter expenses by category
* 💰 Calculate total expenses
* 📊 Expense analysis dashboard
* 📈 Category-wise expense visualization
* 📚 Interactive Swagger API documentation

---

# 🖼️ Screenshots

*Add screenshots of your Landing Page, Expense Tracker, and Analysis Dashboard here.*

Example:

## Landing Page

![Landing Page](screenshots/landing.png)

## Expense Tracker

![Expense Tracker](screenshots/dashboard.png)
![Expense Tracker](screenshots/dashboard1.png)

## Analysis Dashboard

![Analysis Dashboard](screenshots/analysis.png)
![Analysis Dashboard](screenshots/analysis1.png)
```

---

# 🛠️ Tech Stack

## Backend

* FastAPI
* Python
* Uvicorn

## Frontend

* HTML5
* CSS3
* JavaScript
* Chart.js

## Data Storage

* JSON File Storage

## Documentation

* Swagger UI / OpenAPI

---

# 📁 Project Structure

```text
smart-expense-tracker/
│
├── backend/
│   ├── main.py
│   ├── expenses.json
│   └── requirements.txt
│
├── frontend/
│   ├── Landingpage.html
│   ├── index.html
│   ├── analysis.html
│   └── static/
│       ├── styles.css
│       ├── scripts.js
│       ├── analysis.js
│       └── image1.png
│
├── tests/
├── README.md
├── AI_NOTES.md
└── .gitignore
```

---

# 🚀 Run Locally

## 1. Clone Repository

```bash
git clone https://github.com/2200032932/smart-expense-tracker.git

cd smart-expense-tracker
```

---

## 2. Create Virtual Environment

Navigate to backend:

```bash
cd backend
```

Create virtual environment:

```bash
python -m venv venv
```

Activate it:

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

---

## 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 4. Start FastAPI Server

Run:

```bash
uvicorn main:app --reload
```

Application will start at:

```text
http://127.0.0.1:8000
```

---

# 🌐 Application Pages

| Page                       | URL                              |
| -------------------------- | -------------------------------- |
| Landing Page               | `http://127.0.0.1:8000/`         |
| Expense Tracker            | `http://127.0.0.1:8000/app`      |
| Expense Analysis Dashboard | `http://127.0.0.1:8000/analysis` |
| Swagger API Documentation  | `http://127.0.0.1:8000/docs`     |

---

# 🔌 API Endpoints

| Method | Endpoint                      | Description                 |
| ------ | ----------------------------- | --------------------------- |
| GET    | `/api/expenses`               | Get all expenses            |
| GET    | `/api/expenses?category=Food` | Filter expenses by category |
| GET    | `/api/expenses/summary`       | Get expense summary         |
| POST   | `/api/expenses`               | Add a new expense           |
| PUT    | `/api/expenses/{id}`          | Update an expense           |
| PATCH  | `/api/expenses/{id}/complete` | Mark expense completed      |
| DELETE | `/api/expenses/{id}`          | Delete an expense           |

---

# 💾 Data Storage

Expense information is stored locally in:

```text
backend/expenses.json
```

The project does not require an external database, making it simple to set up and run.

---

# ☁️ Deployment

The application is deployed using **Render**.

🌐 **Live Application:**
https://smart-expense-tracker-pb1t.onrender.com/

Deployment includes:

* FastAPI backend hosting
* Frontend serving through FastAPI templates
* Static file hosting
* Production Uvicorn server

---

# 🧪 Testing

Run tests from the project root:

```bash
pytest
```

or:

```bash
pytest tests/
```

---

# 🔮 Future Enhancements

* User authentication
* Database integration (SQLite/PostgreSQL)
* Monthly expense reports
* Expense search functionality
* Export expenses as CSV/PDF
* Docker support
* Cloud database migration

---

# 👩‍💻 Author

**Rishitha Pasupuleti**

Built as a full-stack web application using **FastAPI and modern web technologies**.
