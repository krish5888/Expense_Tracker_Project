import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';
const blank = { title:'', amount:'', category:'Housing', ExpDate:new Date().toISOString().slice(0,10), PtyMet:'UPI', ExpDesc:'' };
export default function ExpenseForm({ edit=false }) {
  const [data,setData]=useState(blank); const [error,setError]=useState(''); const navigate=useNavigate(); const {id}=useParams();
  useEffect(()=>{ if(edit) api.get(`/${id}`).then(r=>setData({...r.data,ExpDate:r.data.ExpDate.slice(0,10)})).catch(()=>setError('Could not load expense')); },[edit,id]);
  const change=e=>setData({...data,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setError('');try{if(edit) await api.put(`/${id}`,{...data,amount:Number(data.amount)});else await api.post('/',{...data,amount:Number(data.amount)});navigate('/dashboard');}catch(err){setError(err.response?.data?.message || 'Unable to save expense');}};
  return <div className="container py-4" style={{maxWidth:760}}><div className="card border-0 shadow-sm"><div className="card-body p-4"><h2 className="fw-bold mb-1">{edit?'Update Expense':'Add Expense'}</h2><p className="text-secondary">Enter your expense information below.</p>{error&&<div className="alert alert-danger">{error}</div>}<form onSubmit={submit} className="row g-3">
    <div className="col-md-6"><label className="form-label">Title</label><input className="form-control" name="title" value={data.title} onChange={change} required/></div>
    <div className="col-md-6"><label className="form-label">Amount (₹)</label><input type="number" min="0" step="0.01" className="form-control" name="amount" value={data.amount} onChange={change} required/></div>
    <div className="col-md-6"><label className="form-label">Category</label><select className="form-select" name="category" value={data.category} onChange={change}>{['Housing','Insurance','Account','Mobile','Computer','Food','Travel','Shopping','Other'].map(x=><option key={x}>{x}</option>)}</select></div>
    <div className="col-md-6"><label className="form-label">Date</label><input type="date" className="form-control" name="ExpDate" value={data.ExpDate} onChange={change} required/></div>
    <div className="col-md-6"><label className="form-label">Payment Method</label><select className="form-select" name="PtyMet" value={data.PtyMet} onChange={change}>{['UPI','Paytem','Google Pay','Cash','Card','Bank Transfer'].map(x=><option key={x}>{x}</option>)}</select></div>
    <div className="col-12"><label className="form-label">Description</label><textarea rows="3" className="form-control" name="ExpDesc" value={data.ExpDesc} onChange={change}/></div>
    <div className="col-12 d-flex gap-2"><button className="btn btn-success">{edit?'Update Expense':'Save Expense'}</button><button type="button" className="btn btn-outline-secondary" onClick={()=>navigate('/dashboard')}>Cancel</button></div>
  </form></div></div></div>;
}
