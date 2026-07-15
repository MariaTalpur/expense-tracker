import { useState } from "react";

export default function TransactionForm({ onAddTransaction }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!text.trim() || !amount) return;

    onAddTransaction({
      text: text.trim(),
      amount: Number(amount),
      type,
    });

    setText("");
    setAmount("");
    setType("income");
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2 className="form-title">Add Transaction</h2>

      <div className="form-row">
        <label className="field">
          <span className="field-label">Description</span>
          <input
            className="field-input"
            type="text"
            placeholder="e.g. Salary, Groceries"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </label>

        <label className="field">
          <span className="field-label">Amount</span>
          <input
            className="field-input"
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </label>

        <label className="field">
          <span className="field-label">Type</span>
          <select
            className="field-input"
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>
      </div>

      <button type="submit" className="button-primary">
        Add Transaction
      </button>
    </form>
  );
}