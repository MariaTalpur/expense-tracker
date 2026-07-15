import { useEffect, useState } from "react";
import axios from "axios";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

const API_URL = "http://localhost:5000/api/transactions";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(API_URL);
      setTransactions(response.data);
      setError("");
    } catch {
      setError("Could not load transactions. Is the backend running?");
    } finally {
      setIsLoading(false);
    }
  };

  const addTransaction = async (transaction) => {
    try {
      const response = await axios.post(API_URL, transaction);
      setTransactions((prev) => [response.data, ...prev]);
    } catch {
      setError("Could not add transaction.");
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTransactions((prev) => prev.filter((item) => item._id !== id));
    } catch {
      setError("Could not delete transaction.");
    }
  };

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = income - expense;

  return (
    <main className="dashboard">
      <section className="summary-grid">
        <div className="summary-card balance">
          <span className="summary-label">Total Balance</span>
          <span className="summary-value">${balance.toLocaleString()}</span>
        </div>
        <div className="summary-card income">
          <span className="summary-label">Income</span>
          <span className="summary-value">${income.toLocaleString()}</span>
        </div>
        <div className="summary-card expense">
          <span className="summary-label">Expense</span>
          <span className="summary-value">${expense.toLocaleString()}</span>
        </div>
      </section>

      {error && <p className="error-banner">{error}</p>}

      <section className="dashboard-grid">
        <TransactionForm onAddTransaction={addTransaction} />
        {isLoading ? (
          <p className="loading-state">Loading transactions...</p>
        ) : (
          <TransactionList transactions={transactions} onDeleteTransaction={deleteTransaction} />
        )}
      </section>
    </main>
  );
}