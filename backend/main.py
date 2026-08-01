from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from pathlib import Path
from datetime import date
import json
import os
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi import Request

app = FastAPI(
    title="Smart Expense Tracker API",
    description="REST API for managing personal expenses",
    version="1.0.0"

)

BASE_DIR = Path(__file__).resolve().parent.parent
templates = Jinja2Templates(directory=BASE_DIR / "frontend")

app.mount("/static", StaticFiles(directory=BASE_DIR / "frontend" / "static"), name="static")


# Allow our separate frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
DATA_FILE = "expenses.json"


def load_expenses():
    if not os.path.exists(DATA_FILE):
        return []

    with open(DATA_FILE, "r") as file:
        return json.load(file)


def save_expenses(expenses):
    with open(DATA_FILE, "w") as file:
        json.dump(expenses, file, indent=4)

# --------------------------------------------------
# Expense Model
# --------------------------------------------------

class Expense(BaseModel):
    title: str = Field(..., min_length=1)
    amount: float = Field(..., gt=0)
    category: str = Field(..., min_length=1)
    date: date
    completed: bool = False


class ExpenseUpdate(BaseModel):
    title: str = Field(..., min_length=1)
    amount: float = Field(..., gt=0)
    category: str = Field(..., min_length=1)
    date: date


# --------------------------------------------------
# Home
# --------------------------------------------------

@app.get("/", response_class=HTMLResponse)
async def landing(request: Request):
    return templates.TemplateResponse(
    request=request,
    name="Landingpage.html"
)
    
# --------------------------------------------------
# Expense Tracker UI
# --------------------------------------------------

@app.get("/app", response_class=HTMLResponse)
async def expense_tracker(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html"
    )

# --------------------------------------------------
# ANALYSIS PAGE
# --------------------------------------------------

@app.get("/analysis", response_class=HTMLResponse)
async def analysis(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="analysis.html"
    )

# --------------------------------------------------
# ADD EXPENSE
# --------------------------------------------------

@app.post("/api/expenses", status_code=201)
def add_expense(expense: Expense):

    expenses = load_expenses()

    # Generate a simple ID
    if expenses:
        new_id = max(item["id"] for item in expenses) + 1
    else:
        new_id = 1

    new_expense = {
        "id": new_id,
        "title": expense.title,
        "amount": expense.amount,
        "category": expense.category,
        "date": str(expense.date),
        "completed": expense.completed
    }

    expenses.append(new_expense)
    save_expenses(expenses)

    return {
        "success": True,
        "message": "Expense added successfully",
        "data": new_expense
    }


# --------------------------------------------------
# GET ALL / FILTER BY CATEGORY
# --------------------------------------------------

@app.get("/api/expenses")
def get_expenses(category: str | None = None):

    expenses = load_expenses()

    if category:
        expenses = [
            expense
            for expense in expenses
            if expense["category"].lower() == category.lower()
        ]

    return {
        "success": True,
        "count": len(expenses),
        "data": expenses
    }


# --------------------------------------------------
# GET SUMMARY
# --------------------------------------------------

@app.get("/api/expenses/summary")
def get_summary(category: str | None = None):

    expenses = load_expenses()

    if category:
        expenses = [
            expense
            for expense in expenses
            if expense["category"].lower() == category.lower()
        ]

    total = sum(expense["amount"] for expense in expenses)

    return {
        "success": True,
        "category": category,
        "total": round(total, 2)
    }


# --------------------------------------------------
# UPDATE EXPENSE
# --------------------------------------------------

@app.put("/api/expenses/{expense_id}")
def update_expense(expense_id: int, updated_expense: ExpenseUpdate):

    expenses = load_expenses()

    for expense in expenses:

        if expense["id"] == expense_id:

            # Keep the existing completed status
            completed_status = expense.get("completed", False)

            expense["title"] = updated_expense.title
            expense["amount"] = updated_expense.amount
            expense["category"] = updated_expense.category
            expense["date"] = str(updated_expense.date)
            expense["completed"] = completed_status

            save_expenses(expenses)

            return {
                "success": True,
                "message": "Expense updated successfully",
                "data": expense
            }

    raise HTTPException(
        status_code=404,
        detail="Expense not found"
    )


# --------------------------------------------------
# CHECK / UNCHECK EXPENSE
# --------------------------------------------------

@app.patch("/api/expenses/{expense_id}/complete")
def toggle_complete(expense_id: int):

    expenses = load_expenses()

    for expense in expenses:

        if expense["id"] == expense_id:

            expense["completed"] = not expense.get("completed", False)

            save_expenses(expenses)

            return {
                "success": True,
                "message": "Expense status updated",
                "data": expense
            }

    raise HTTPException(
        status_code=404,
        detail="Expense not found"
    )


# --------------------------------------------------
# DELETE EXPENSE
# --------------------------------------------------

@app.delete("/api/expenses/{expense_id}")
def delete_expense(expense_id: int):

    expenses = load_expenses()

    for expense in expenses:

        if expense["id"] == expense_id:

            expenses.remove(expense)
            save_expenses(expenses)

            return {
                "success": True,
                "message": "Expense deleted successfully"
            }

    raise HTTPException(
        status_code=404,
        detail="Expense not found"
    )