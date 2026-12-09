import { Link, NavLink } from 'react-router-dom';
export default function Navbar() {
  return <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm"><div className="container">
    <Link className="navbar-brand fw-bold" to="/"><i className="bi bi-wallet2 me-2 text-warning"/>Expense Tracker</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"/></button>
    <div className="collapse navbar-collapse" id="mainNav"><div className="navbar-nav ms-auto">
      <NavLink end className="nav-link" to="/">Home</NavLink><NavLink className="nav-link" to="/dashboard">Dashboard</NavLink><NavLink className="nav-link" to="/add">Add Expense</NavLink>
    </div></div>
  </div></nav>;
}
