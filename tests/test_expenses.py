import sys
from pathlib import Path

from fastapi.testclient import TestClient

sys.path.append(
    str(Path(__file__).resolve().parent.parent / "backend")
)

from main import app

client = TestClient(app)


def test_home_page():
    response = client.get("/")

    assert response.status_code == 200


def test_get_expenses():

    response = client.get("/api/expenses")

    assert response.status_code == 200

    data = response.json()

    assert "data" in data


def test_add_expense():

    expense = {
        "title": "Test Expense",
        "amount": 100,
        "category": "Food",
        "date": "2026-08-01",
        "completed": False
    }

    response = client.post(
        "/api/expenses",
        json=expense
    )

    assert response.status_code in [200, 201]


def test_summary():

    response = client.get(
        "/api/expenses/summary"
    )

    assert response.status_code == 200

    data = response.json()

    assert "total" in data