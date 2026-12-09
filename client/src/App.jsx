import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ExpenseForm from './pages/ExpenseForm.jsx';
export default function App() { return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/dashboard" element={<Dashboard/>}/><Route path="/add" element={<ExpenseForm/>}/><Route path="/edit/:id" element={<ExpenseForm edit/>}/><Route path="*" element={<Home/>}/></Routes></>; }
