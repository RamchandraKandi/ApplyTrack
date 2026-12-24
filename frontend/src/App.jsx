import React, { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, Plus, Search, LogOut, Trash2, ExternalLink, LayoutDashboard, X, Pencil, CheckCircle2, Clock3, CalendarDays, Users } from "lucide-react";
import api from "./api";

const STATUSES = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];
const emptyForm = { company: "", role: "", location: "", jobLink: "", appliedDate: new Date().toISOString().slice(0, 10), status: "Applied", notes: "" };

function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      localStorage.setItem("applytrack_token", data.token); onLogin(data.user);
    } catch (err) { setError(err.response?.data?.message || "Unable to connect to the server."); }
    finally { setBusy(false); }
  };
  return <main className="auth-shell"><section className="auth-card">
    <div className="brand-mark"><BriefcaseBusiness size={25}/></div><p className="eyebrow">YOUR CAREER, ORGANIZED</p>
    <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1><p className="muted">Keep every opportunity moving forward.</p>
    <form onSubmit={submit} className="form-stack">
      {mode === "register" && <label>Full name<input required minLength="2" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label>}
      <label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
      <label>Password<input required minLength="8" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 8 characters"/></label>
      {error && <p className="error">{error}</p>}
      <button className="primary-btn full" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
    </form>
    <p className="switch-auth">{mode === "login" ? "New to ApplyTrack?" : "Already have an account?"} <button onClick={()=>{setMode(mode==="login"?"register":"login");setError("");}}>{mode==="login"?"Create an account":"Sign in"}</button></p>
  </section></main>;
}

function ApplicationModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || emptyForm);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const update = (key, value) => setForm(old=>({...old,[key]:value}));
  const submit = async (e) => { e.preventDefault(); setError(""); setBusy(true); try { await onSave(form); onClose(); } catch(err) { setError(err.response?.data?.message || "Could not save application."); } finally { setBusy(false); } };
  return <div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="modal">
    <div className="modal-head"><div><p className="eyebrow">APPLICATION DETAILS</p><h2>{initial ? "Edit application" : "Add an application"}</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X/></button></div>
    <form className="form-stack" onSubmit={submit}>
      <div className="two-col"><label>Company *<input required maxLength="100" value={form.company} onChange={e=>update("company",e.target.value)} placeholder="e.g. Frigga Cloud"/></label><label>Role *<input required maxLength="100" value={form.role} onChange={e=>update("role",e.target.value)} placeholder="e.g. Software Developer Intern"/></label></div>
      <div className="two-col"><label>Location<input maxLength="100" value={form.location} onChange={e=>update("location",e.target.value)} placeholder="e.g. Hyderabad / Remote"/></label><label>Applied date<input type="date" required value={String(form.appliedDate).slice(0,10)} onChange={e=>update("appliedDate",e.target.value)}/></label></div>
      <div className="two-col"><label>Status<select value={form.status} onChange={e=>update("status",e.target.value)}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select></label><label>Job link<input type="url" value={form.jobLink} onChange={e=>update("jobLink",e.target.value)} placeholder="https://…"/></label></div>
      <label>Notes<textarea rows="3" maxLength="1000" value={form.notes} onChange={e=>update("notes",e.target.value)} placeholder="Interview details, contact person, follow-up…"/></label>
      {error && <p className="error">{error}</p>}<div className="modal-actions"><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button className="primary-btn" disabled={busy}>{busy?"Saving…":initial?"Save changes":"Add application"}</button></div>
    </form>
  </section></div>;
}

function Dashboard({ user, onLogout }) {
  const [items,setItems]=useState([]), [loading,setLoading]=useState(true), [error,setError]=useState("");
  const [search,setSearch]=useState(""), [filter,setFilter]=useState("All"), [modal,setModal]=useState(null);
  const [notice,setNotice]=useState("");
  const load = async () => { setLoading(true);setError("");try{const {data}=await api.get("/applications");setItems(data.applications);}catch(err){setError(err.response?.data?.message||"Could not load applications.");}finally{setLoading(false);} };
  useEffect(()=>{load();},[]);
  const visible=useMemo(()=>items.filter(x=>(filter==="All"||x.status===filter)&&`${x.company} ${x.role}`.toLowerCase().includes(search.toLowerCase())),[items,filter,search]);
  const stats=[{label:"Total applications",value:items.length,icon:BriefcaseBusiness,tone:"blue"},{label:"In progress",value:items.filter(x=>["Applied","Shortlisted","Interview"].includes(x.status)).length,icon:Clock3,tone:"amber"},{label:"Interviews",value:items.filter(x=>x.status==="Interview").length,icon:CalendarDays,tone:"purple"},{label:"Offers",value:items.filter(x=>x.status==="Selected").length,icon:CheckCircle2,tone:"green"}];
  const save=async(form)=>{if(modal?.id){const {data}=await api.patch(`/applications/${modal.id}`,form);setItems(old=>old.map(x=>x._id===modal.id?data.application:x));setNotice("Application updated.");}else{const {data}=await api.post("/applications",form);setItems(old=>[data.application,...old]);setNotice("Application added.");}};
  const remove=async(id)=>{if(!window.confirm("Delete this application?"))return;try{await api.delete(`/applications/${id}`);setItems(old=>old.filter(x=>x._id!==id));setNotice("Application deleted.");}catch(err){setError(err.response?.data?.message||"Could not delete application.");}};
  return <div className="app-shell">
    <aside className="sidebar"><div className="brand"><span className="brand-mark small"><BriefcaseBusiness size={19}/></span><b>ApplyTrack</b></div><div className="nav-active"><LayoutDashboard size={18}/> Dashboard</div><div className="sidebar-bottom"><div className="avatar">{user.name?.[0]?.toUpperCase()}</div><div className="user-info"><b>{user.name}</b><span>{user.email}</span></div><button className="icon-btn" onClick={onLogout} title="Sign out"><LogOut size={18}/></button></div></aside>
    <main className="main-content"><header className="topbar"><div><p className="eyebrow">OVERVIEW</p><h1>Good to see you, {user.name.split(" ")[0]} 👋</h1><p className="muted">Here's what's happening with your applications.</p></div><button className="primary-btn" onClick={()=>setModal({})}><Plus size={18}/> Add application</button></header>
      <section className="stats-grid">{stats.map(s=><article className="stat-card" key={s.label}><div className={`stat-icon ${s.tone}`}><s.icon size={20}/></div><p>{s.label}</p><strong>{s.value}</strong></article>)}</section>
      <section className="list-panel"><div className="list-heading"><div><h2>Your applications</h2><p className="muted">{visible.length} {visible.length===1?"opportunity":"opportunities"} found</p></div><div className="filters"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search company or role"/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option>{STATUSES.map(s=><option key={s}>{s}</option>)}</select></div></div>
      {notice&&<p className="success-note">{notice}</p>}{error&&<p className="error">{error}</p>}
      {loading?<div className="empty-state">Loading your applications…</div>:visible.length===0?<div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={25}/></div><h3>{items.length?"No matching applications":"Your tracker is ready"}</h3><p>{items.length?"Try changing your search or filter.":"Add your first job or internship application to get started."}</p>{!items.length&&<button className="primary-btn" onClick={()=>setModal({})}><Plus size={17}/> Add your first application</button>}</div>:
      <div className="table-wrap"><table><thead><tr><th>COMPANY & ROLE</th><th>LOCATION</th><th>APPLIED DATE</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{visible.map(item=><tr key={item._id}><td><div className="company-cell"><div className="company-avatar">{item.company[0]?.toUpperCase()}</div><div><b>{item.company}</b><span>{item.role}</span></div></div></td><td>{item.location||"—"}</td><td>{new Date(item.appliedDate).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}</td><td><span className={`status status-${item.status.toLowerCase()}`}>{item.status}</span></td><td><div className="actions">{item.jobLink&&<a className="icon-btn" href={item.jobLink} target="_blank" rel="noreferrer" title="Open job link"><ExternalLink size={16}/></a>}<button className="icon-btn" onClick={()=>setModal({id:item._id,...item,appliedDate:String(item.appliedDate).slice(0,10)})} title="Edit"><Pencil size={16}/></button><button className="icon-btn danger" onClick={()=>remove(item._id)} title="Delete"><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>}
      </section><footer>ApplyTrack · Built with the MERN stack · Keep moving forward.</footer>
    </main>{modal&&<ApplicationModal initial={modal.id?modal:null} onClose={()=>setModal(null)} onSave={save}/>}
  </div>;
}

export default function App(){
  const [user,setUser]=useState(null),[checking,setChecking]=useState(true);
  useEffect(()=>{const token=localStorage.getItem("applytrack_token");if(!token){setChecking(false);return;}api.get("/auth/me").then(({data})=>setUser(data.user)).catch(()=>localStorage.removeItem("applytrack_token")).finally(()=>setChecking(false));},[]);
  const logout=()=>{localStorage.removeItem("applytrack_token");setUser(null);};
  if(checking)return <div className="loading-screen">Loading ApplyTrack…</div>;
  return <Routes><Route path="*" element={user?<Dashboard user={user} onLogout={logout}/>:<AuthPage onLogin={setUser}/>} /></Routes>;
}
