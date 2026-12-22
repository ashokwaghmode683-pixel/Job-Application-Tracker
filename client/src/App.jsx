import { useCallback, useEffect, useMemo, useState } from 'react';
import { Activity, BriefcaseBusiness, Building2, CalendarDays, CheckCircle2, CirclePlus, Filter, LayoutDashboard, Search, Trash2, TrendingUp, X } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const emptyForm = { company: '', role: '', status: 'Applied', appliedDate: new Date().toISOString().slice(0, 10), jobUrl: '', notes: '' };
const statuses = ['All', 'Applied', 'Interview', 'Offer', 'Rejected', 'Wishlist'];

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || 'Something went wrong. Please try again.');
  return payload;
}

function StatCard({ title, value, icon: Icon, tone, helper }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><p>{title}</p><strong>{value}</strong><span>{helper}</span></article>;
}

function ApplicationModal({ initial, onClose, onSave, saving }) {
  const [form, setForm] = useState(initial || emptyForm);
  const [error, setError] = useState('');
  const change = (event) => setForm((old) => ({ ...old, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault(); setError('');
    if (!form.company.trim() || !form.role.trim()) return setError('Company and role are required.');
    try { await onSave({ ...form, company: form.company.trim(), role: form.role.trim() }); }
    catch (err) { setError(err.message); }
  };
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><section className="modal"><div className="modal-head"><div><span className="eyebrow">APPLICATION DETAILS</span><h2>{initial ? 'Edit application' : 'Add application'}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X/></button></div><form onSubmit={submit} className="form-grid"><label>Company name *<input name="company" value={form.company} onChange={change} placeholder="e.g. Frigga Cloud" maxLength="100" required/></label><label>Job role *<input name="role" value={form.role} onChange={change} placeholder="e.g. Software Developer Intern" maxLength="120" required/></label><label>Status<select name="status" value={form.status} onChange={change}>{statuses.slice(1).map(s => <option key={s}>{s}</option>)}</select></label><label>Applied date<input type="date" name="appliedDate" value={String(form.appliedDate).slice(0,10)} onChange={change}/></label><label className="full">Job posting URL<input type="url" name="jobUrl" value={form.jobUrl} onChange={change} placeholder="https://..."/></label><label className="full">Notes<textarea name="notes" value={form.notes} onChange={change} rows="3" maxLength="1000" placeholder="Recruiter details, next steps, interview notes..."/></label>{error && <p className="form-error full">{error}</p>}<div className="form-actions full"><button type="button" className="button secondary" onClick={onClose}>Cancel</button><button className="button primary" disabled={saving}>{saving ? 'Saving...' : initial ? 'Save changes' : 'Add application'}</button></div></form></section></div>;
}

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({ total: 0, Applied: 0, Interview: 0, Offer: 0, Rejected: 0, Wishlist: 0 });
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [modal, setModal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');
  const [loadError, setLoadError] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setLoadError('');
    try {
      const query = new URLSearchParams({ search, status });
      const [list, summary] = await Promise.all([request(`/applications?${query}`), request('/applications/stats')]);
      setApplications(list.data); setStats(summary.data);
    } catch (error) { setLoadError(error.message); }
    finally { setLoading(false); }
  }, [search, status]);
  useEffect(() => { const timer = setTimeout(load, 250); return () => clearTimeout(timer); }, [load]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 3000); return () => clearTimeout(timer); }, [notice]);

  const save = async (data) => {
    setSaving(true);
    try {
      const editing = Boolean(modal?._id);
      await request(editing ? `/applications/${modal._id}` : '/applications', { method: editing ? 'PUT' : 'POST', body: JSON.stringify(data) });
      setModal(null); setNotice(editing ? 'Application updated.' : 'Application added.'); await load();
    } finally { setSaving(false); }
  };
  const remove = async (id) => {
    if (!window.confirm('Delete this application? This cannot be undone.')) return;
    try { await request(`/applications/${id}`, { method: 'DELETE' }); setNotice('Application deleted.'); await load(); }
    catch (error) { setNotice(error.message); }
  };
  const formattedDate = (date) => date ? new Date(`${String(date).slice(0,10)}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  const rows = useMemo(() => applications, [applications]);

  return <div className="app-shell"><aside className="sidebar"><div className="brand"><div className="brand-mark"><Activity size={21}/></div><span>trackly<span className="brand-dot">.</span></span></div><div className="workspace-label">WORKSPACE</div><div className="nav-item active"><LayoutDashboard size={18}/> Overview</div><div className="nav-item"><BriefcaseBusiness size={18}/> Applications <span className="nav-count">{stats.total}</span></div><div className="sidebar-bottom"><div className="profile-avatar">A</div><div><b>Ashok Waghmode</b><small>Candidate workspace</small></div></div></aside>
    <main className="main"><header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Overview</b></div><div className="top-actions"><span className="live-dot"/> <span className="top-label">Your career dashboard</span><div className="top-avatar">A</div></div></header>
      <div className="content"><div className="page-heading"><div><span className="eyebrow">MONITOR YOUR PROGRESS</span><h1>Good to see you, Ashok <span>✦</span></h1><p>Keep every opportunity organised, from application to offer.</p></div><button className="button primary" onClick={() => setModal({ ...emptyForm })}><CirclePlus size={17}/> Add application</button></div>
        <section className="stats-grid"><StatCard title="Total applications" value={stats.total} icon={BriefcaseBusiness} tone="blue" helper="All tracked opportunities"/><StatCard title="In progress" value={stats.Applied + stats.Interview} icon={TrendingUp} tone="violet" helper="Applied + interviews"/><StatCard title="Interviews" value={stats.Interview} icon={CalendarDays} tone="amber" helper="Keep preparing"/><StatCard title="Offers received" value={stats.Offer} icon={CheckCircle2} tone="green" helper="Great progress"/></section>
        <section className="panel"><div className="panel-heading"><div><h2>Applications</h2><p>Manage and track your job opportunities.</p></div><div className="panel-total"><span className="live-dot"/> {stats.total} tracked</div></div><div className="toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company or role..."/></div><div className="filter-wrap"><Filter size={16}/><select value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter by status">{statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All statuses' : s}</option>)}</select></div></div>
          {loadError ? <div className="empty-state"><div className="empty-icon">!</div><h3>Could not load applications</h3><p>{loadError}</p><button className="button secondary" onClick={load}>Try again</button></div> : loading ? <div className="empty-state"><div className="loader"/><p>Loading your applications...</p></div> : rows.length === 0 ? <div className="empty-state"><div className="empty-icon"><Building2/></div><h3>{search || status !== 'All' ? 'No matching applications' : 'Your next opportunity starts here'}</h3><p>{search || status !== 'All' ? 'Try changing your search or filter.' : 'Add your first application to start tracking your career journey.'}</p>{!search && status === 'All' && <button className="button primary" onClick={() => setModal({ ...emptyForm })}><CirclePlus size={16}/> Add your first application</button>}</div> : <div className="table-scroll"><table><thead><tr><th>COMPANY / ROLE</th><th>DATE APPLIED</th><th>STATUS</th><th>JOB LINK</th><th className="right">ACTIONS</th></tr></thead><tbody>{rows.map(item => <tr key={item._id}><td><div className="company-cell"><div className="company-logo">{item.company.slice(0,1).toUpperCase()}</div><div><b>{item.company}</b><span>{item.role}</span></div></div></td><td className="date-cell">{formattedDate(item.appliedDate)}</td><td><span className={`status-pill ${item.status.toLowerCase()}`}>{item.status}</span></td><td>{item.jobUrl ? <a className="job-link" href={item.jobUrl} target="_blank" rel="noreferrer">View posting ↗</a> : <span className="muted">—</span>}</td><td><div className="row-actions"><button className="text-action" onClick={() => setModal(item)}>Edit</button><button className="delete-action" onClick={() => remove(item._id)} aria-label={`Delete ${item.company}`}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>}
          <div className="panel-footer"><span>Showing {rows.length} {rows.length === 1 ? 'application' : 'applications'}</span><span>Changes are saved to your database</span></div>
        </section><footer className="footer">Trackly <span>·</span> Built to keep your career moving.</footer>
      </div></main>{notice && <div className="toast"><CheckCircle2 size={17}/>{notice}</div>}{modal && <ApplicationModal initial={modal._id ? modal : null} onClose={() => setModal(null)} onSave={save} saving={saving}/>}
    </div>;
}
