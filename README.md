# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite.

## Features

- Inputs for loan amount, annual interest rate, and tenure in months
- Input validation with clear error messages
- Calculates monthly EMI, total interest, and total payment
- Handles a 0% interest rate
- Indian Rupee (INR) currency formatting
- Reset action and responsive layout
- Accessible labels and live announcement of calculation results

## Formula

"For a non-zero monthly interest rate:
"
`"EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`"

Where:
- `P` = principal loan amount
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = tenure in months

When the interest rate is 0%, `EMI = P / n`.

## Run locally

Requirements: Node.js 18 or later and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Validation rules

- Loan amount must be a number greater than zero.
- Annual interest rate must be between 0% and 100%, inclusive.
- Tenure must be a whole number from 1 to 600 months.

## Manual test checklist

1. Valid values: amount `500000`, rate `10`, tenure `60` — results should display.
2. Zero interest: amount `120000`, rate `0`, tenure `12` — EMI should be `₹10,000`.
3. Zero or negative amount — show an amount validation message.
4. Negative rate or rate above 100 — show a rate validation message.
5. Empty tenure, decimal tenure, or tenure above 600 — show a tenure validation message.
6. Reset — clear all fields and hide the calculated result.
7. Small screen — fields and result cards should remain readable.

## Note

This calculator provides an estimate only. Lender fees, payment schedules and rounding rules can affect actual repayments.
