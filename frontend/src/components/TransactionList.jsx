import { FaTrash } from "react-icons/fa";

export default function TransactionList({ transactions, onDeleteTransaction }) {
  return (
    <div className="transaction-list">
      <h2 className="list-title">Transaction History</h2>

      {transactions.length === 0 ? (
        <p className="empty-state">No transactions yet. Add one above.</p>
      ) : (
        <ul className="list">
          {transactions.map((transaction) => (
            <li key={transaction._id} className={`list-item ${transaction.type}`}>
              <div className="list-item-info">
                <span className="list-item-text">{transaction.text}</span>
                <span className="list-item-date">
                  {new Date(transaction.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="list-item-actions">
                <span className="list-item-amount">
                  {transaction.type === "expense" ? "-" : "+"}
                  {transaction.amount.toLocaleString()}
                </span>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => onDeleteTransaction(transaction._id)}
                  aria-label="Delete transaction"
                >
                  <FaTrash size={14} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}