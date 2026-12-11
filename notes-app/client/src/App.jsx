import {useEffect,useState} from 'react';
const API=(import.meta.env.VITE_API_URL||'http://localhost:5000')+'/api/items';
const H={'Content-Type':'application/json'};
const send=(m,b,id='')=>fetch(API+(id?'/'+id:''),{method:m,headers:H,body:b&&JSON.stringify(b)});
function useItems(){const [items,setItems]=useState([]),[msg,setMsg]=useState('Loading…');
const load=()=>fetch(API).then(r=>r.json()).then(d=>{setItems(d);setMsg('')}).catch(()=>setMsg('Server waking up, retry in a few seconds…'));
useEffect(()=>{load()},[]);return {items,msg,load}}

const COL=['#fef08a','#bbf7d0','#bfdbfe','#fbcfe8','#fed7aa'];
export default function App(){
 const {items,msg,load}=useItems();const [t,setT]=useState(''),[c,setC]=useState(''),[q,setQ]=useState(''),[ed,setEd]=useState(null);
 const add=async e=>{e.preventDefault();if(!t.trim())return;await send('POST',{title:t,content:c});setT('');setC('');load()};
 const save=async()=>{await send('PUT',{title:ed.title,content:ed.content},ed._id);setEd(null);load()};
 const shown=items.filter(i=>(i.title+(i.content||'')).toLowerCase().includes(q.toLowerCase()));
 return <div className="app"><h1>📝 QuickNotes</h1><input className="search" placeholder="🔍 Search notes" value={q} onChange={e=>setQ(e.target.value)}/>
 <form onSubmit={add}><input value={t} onChange={e=>setT(e.target.value)} placeholder="Title"/><textarea value={c} onChange={e=>setC(e.target.value)} placeholder="Write something…"/><button>Save note</button></form>
 {msg&&<p>{msg}</p>}<div className="grid">{shown.map((i,n)=><div key={i._id} className="note" style={{background:COL[n%5]}}>
 {ed&&ed._id===i._id?<><input value={ed.title} onChange={e=>setEd({...ed,title:e.target.value})}/><textarea value={ed.content||''} onChange={e=>setEd({...ed,content:e.target.value})}/><button onClick={save}>Save</button></>:
 <><h3>{i.title}</h3><p>{i.content}</p><div><button onClick={()=>setEd(i)}>Edit</button><button onClick={async()=>{await send('DELETE',null,i._id);load()}}>Delete</button></div></>}</div>)}</div></div>}
