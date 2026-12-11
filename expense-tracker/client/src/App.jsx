import {useEffect,useState} from 'react';
const API=(import.meta.env.VITE_API_URL||'http://localhost:5000')+'/api/items';
const FIELDS=[{"n": "title", "l": "Expense"}, {"n": "amount", "l": "Amount", "t": "number"}, {"n": "category", "l": "Category", "o": ["Food", "Travel", "Bills", "Other"]}], TOGGLE=null, TITLE="Expense Tracker";
export default function App(){
  const [items,setItems]=useState([]),[form,setForm]=useState({}),[err,setErr]=useState('');
  const load=()=>fetch(API).then(r=>r.json()).then(setItems).catch(()=>setErr('Cannot reach API'));
  useEffect(()=>{load()},[]);
  const add=async e=>{e.preventDefault();const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
    if(!r.ok){setErr((await r.json()).error);return}setErr('');setForm({});load()};
  const del=async id=>{await fetch(API+'/'+id,{method:'DELETE'});load()};
  const toggle=async i=>{await fetch(API+'/'+i._id,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({[TOGGLE]:!i[TOGGLE]})});load()};
  return(<div className="wrap"><h1>{TITLE}</h1>
    <form onSubmit={add}>{FIELDS.map(f=>f.o?
      <select key={f.n} value={form[f.n]||''} onChange={e=>setForm({...form,[f.n]:e.target.value})}><option value="">{f.l}</option>{f.o.map(o=><option key={o}>{o}</option>)}</select>:
      <input key={f.n} type={f.t||'text'} placeholder={f.l} value={form[f.n]||''} onChange={e=>setForm({...form,[f.n]:e.target.value})}/>)}
      <button>Add</button></form>
    {err&&<p className="err">{err}</p>}
    <ul>{items.map(i=><li key={i._id}>
      {TOGGLE&&<input type="checkbox" checked={!!i[TOGGLE]} onChange={()=>toggle(i)}/>}
      <span style={{textDecoration:TOGGLE&&i[TOGGLE]?'line-through':'none'}}>{FIELDS.map(f=>i[f.n]).filter(Boolean).join(' • ')}</span>
      <button onClick={()=>del(i._id)}>✕</button></li>)}</ul></div>)}
