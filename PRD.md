# Product Requirements Document
## Simple Personal Finance App

**Version:** 1.0  
**Date:** 2026-04-05  
**Status:** Draft

---

## 1. Overview

A lightweight, browser-based personal finance tracker that lets users log income and expenses, view a monthly summary, and understand where their money is going — all without accounts, backends, or complex setup.

---

## 2. Goals

- Give users a frictionless way to track daily income and expenses
- Provide a clear monthly snapshot of their financial health
- Require zero setup: no sign-up, no install, no backend

---

## 3. Non-Goals

The following are explicitly out of scope for v1:

- User authentication or accounts
- Budgets or savings goals
- Recurring / scheduled transactions
- Bank or CSV import/export
- Charts or graphs
- Multi-currency support
- Editing transactions (delete and re-add instead)
- Custom category management

---

## 4. Users

Single-user, personal use. The app is intended for one person tracking their own finances locally in a browser.

---

## 5. Features

### 5.1 Add Transaction

The user can log a new transaction by filling out a simple form.

**Fields:**
| Field    | Type         | Required | Default      |
|----------|--------------|----------|--------------|
| Type     | Income / Expense toggle | Yes | Expense |
| Amount   | Number (positive) | Yes | — |
| Category | Dropdown (fixed list) | Yes | — |
| Date     | Date picker  | Yes      | Today        |
| Note     | Short text   | No       | —            |

**Categories:**
- Food & Drink
- Transport
- Housing
- Health
- Entertainment
- Shopping
- Education
- Income
- Other

**Behavior:**
- Submitting adds the transaction to the list immediately
- After submission, amount and note reset to empty; type, category, and date retain their last-used values
- Amount must be a positive number; empty or zero amounts are rejected

---

### 5.2 Transaction List

Displays all transactions for the selected month in reverse chronological order (newest first).

**Each row shows:**
- Date
- Category
- Note (if present)
- Amount (green for income, red for expense)
- Delete button

**Behavior:**
- Deleting a transaction shows a confirmation dialog ("Delete this transaction?"); only deletes if confirmed
- If no transactions exist for the selected month, show an empty state message

---

### 5.3 Month Filter

A previous / next navigation control above the transaction list lets users move between months.

**Behavior:**
- Defaults to the current month on load
- Navigating months filters both the transaction list and the summary
- Cannot navigate to future months

---

### 5.4 Monthly Summary

Displayed at the top of the page, always reflecting the currently selected month.

**Shows:**
- Total Income
- Total Expenses
- Balance (Income − Expenses), colored green if positive, red if negative

**Category Breakdown:**
- A simple table listing each category that has at least one transaction that month
- Two columns: Category | Total Spent

---

## 6. Data & Persistence

- All data is stored in **localStorage** in the user's browser
- No data is sent to any server
- Data persists across page refreshes and browser restarts
- Clearing browser data will erase all transactions (expected behavior, no warning required)

**Storage key:** `pf_transactions`  
**Format:** JSON array of transaction objects

```json
[
  {
    "id": "uuid",
    "type": "expense",
    "amount": 12.50,
    "category": "Food & Drink",
    "date": "2026-04-05",
    "note": "Lunch"
  }
]
```

---

## 7. Tech Stack

| Layer      | Choice              | Reason                          |
|------------|---------------------|---------------------------------|
| Delivery   | Single HTML file    | No build step, easy to share    |
| Logic      | Vanilla JavaScript  | No framework overhead           |
| Styling    | Plain CSS           | Simple, no dependencies         |
| Storage    | localStorage        | No backend needed               |

---

## 8. UI Layout

```
┌─────────────────────────────────────────┐
│  Personal Finance          [ Apr 2026 ▼]│
├─────────────────────────────────────────┤
│  Income: $X,XXX  Expenses: $XXX         │
│  Balance: $X,XXX                        │
│                                         │
│  Category Breakdown                     │
│  Food & Drink     $XX                   │
│  Transport        $XX                   │
├─────────────────────────────────────────┤
│  Add Transaction                        │
│  [Expense] [Income]                     │
│  Amount: [____]  Category: [____▼]      │
│  Date:   [____]  Note:     [____]       │
│                          [Add]          │
├─────────────────────────────────────────┤
│  Apr 5   Food & Drink   Lunch   -$12.50 │
│  Apr 4   Transport      Uber    -$8.00  │
│  Apr 1   Income         Salary +$3,000  │
└─────────────────────────────────────────┘
```

---

## 9. Open Questions

| # | Question | Decision |
|---|----------|----------|
| 1 | Should form retain last-used category between entries? | Yes — type, category, and date persist between entries |
| 2 | Should there be a light/dark mode toggle? | No — light mode only |
| 3 | Should delete require a confirmation? | Yes — confirmation dialog required |

---

## 10. Success Criteria

- A user can add, view, and delete transactions in under 10 seconds per action
- The monthly summary accurately reflects all logged transactions
- Data survives a page refresh
- The entire app runs from a single `.html` file with no internet connection required
