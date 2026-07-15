import { FaWallet } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <FaWallet size={20} />
        <span>Expense Tracker</span>
      </div>
    </header>
  );
}