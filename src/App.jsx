import React from "react";
import { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  // At 0% interest, divide the principal equally across all months.
  if (monthlyRate === 0) return principal / months;

  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("60");
  const [submitted, setSubmitted] = useState(true);

  const errors = useMemo(() => {
    const result = {};
    const p = Number(amount);
    const r = Number(rate);
    const n = Number(tenure);

    if (amount.trim() === "" || !Number.isFinite(p) || p <= 0) {
      result.amount = "Enter a loan amount greater than 0.";
    }
    if (rate.trim() === "" || !Number.isFinite(r) || r < 0 || r > 100) {
      result.rate = "Enter an annual interest rate from 0 to 100%.";
    }
    if (tenure.trim() === "" || !Number.isInteger(n) || n <= 0 || n > 600) {
      result.tenure = "Enter a whole number of months from 1 to 600.";
    }
    return result;
  }, [amount, rate, tenure]);

  const valid = Object.keys(errors).length === 0;
  const result = useMemo(() => {
    if (!valid) return null;
    const principal = Number(amount);
    const months = Number(tenure);
    const emi = calculateEmi(principal, Number(rate), months);
    const totalPayment = emi * months;
    return {
      emi,
      totalPayment,
      totalInterest: totalPayment - principal,
    };
  }, [amount, rate, tenure, valid]);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setAmount("");
    setRate("");
    setTenure("");
    setSubmitted(true);
  }

  return (
    <main className="page">
      <section className="calculator">
        <header className="header">
          <p className="eyebrow">CREDIT PLANNING TOOL</p>
          <h1>Loan EMI Calculator</h1>
          <p className="subtitle">
            Estimate your monthly payment and the total interest on your loan.
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="amount">Loan amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="1"
              step="any"
              inputMode="decimal"
              placeholder="For example, 500000"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              aria-invalid={submitted && Boolean(errors.amount)}
              aria-describedby={submitted && errors.amount ? "amount-error" : undefined}
            />
            {submitted && errors.amount && (
              <small className="error" id="amount-error">{errors.amount}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate (%)</label>
            <input
              id="rate"
              type="number"
              min="0"
              max="100"
              step="any"
              inputMode="decimal"
              placeholder="For example, 10"
              value={rate}
              onChange={(event) => setRate(event.target.value)}
              aria-invalid={submitted && Boolean(errors.rate)}
              aria-describedby={submitted && errors.rate ? "rate-error" : undefined}
            />
            {submitted && errors.rate && (
              <small className="error" id="rate-error">{errors.rate}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan tenure (months)</label>
            <input
              id="tenure"
              type="number"
              min="1"
              max="600"
              step="1"
              inputMode="numeric"
              placeholder="For example, 60"
              value={tenure}
              onChange={(event) => setTenure(event.target.value)}
              aria-invalid={submitted && Boolean(errors.tenure)}
              aria-describedby={submitted && errors.tenure ? "tenure-error" : undefined}
            />
            {submitted && errors.tenure && (
              <small className="error" id="tenure-error">{errors.tenure}</small>
            )}
          </div>

          <div className="actions">
            <button className="primary" type="submit">Calculate EMI</button>
            <button className="secondary" type="button" onClick={handleReset}>Reset</button>
          </div>
        </form>

        <section className="results" aria-live="polite" aria-label="Calculation results">
          <h2>Calculation summary</h2>
          {result ? (
            <div className="result-grid">
              <article className="result-card featured">
                <span>Monthly EMI</span>
                <strong>{currency.format(result.emi)}</strong>
              </article>
              <article className="result-card">
                <span>Total interest</span>
                <strong>{currency.format(result.totalInterest)}</strong>
              </article>
              <article className="result-card">
                <span>Total payment</span>
                <strong>{currency.format(result.totalPayment)}</strong>
              </article>
            </div>
          ) : (
            <p className="empty">Enter valid loan details to see the calculation.</p>
          )}
          <p className="note">
            This is an estimate. Actual payments may vary based on lender terms,
            fees, and rounding.
          </p>
        </section>
      </section>
      <footer>Loan EMI Calculator · React</footer>
    </main>
  );
}
