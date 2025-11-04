import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <h2 className="header-title">My App</h2>
      <nav className="nav">
        <Link to="/" className="nav-link">Login</Link>
        <Link to="/write" className="nav-link">Write Article</Link>
      </nav>
    </header>
  );
}
