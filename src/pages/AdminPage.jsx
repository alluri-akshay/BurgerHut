import React, { useEffect, useState } from "react";
import { FiArrowLeft, FiRefreshCw, FiShoppingBag, FiCalendar, FiMail } from "react-icons/fi";
import { Link } from "react-router-dom";
import { adminCollections, stateLabel } from "../data/admin";
import { fetchAdminRecords, updateAdminStatus } from "../data/api";

const icons = { orders: FiShoppingBag, reservations: FiCalendar, messages: FiMail };
const money = value => "₹" + Number(value).toFixed(2);
const formatDate = value => new Date(value).toLocaleString();

function RecordDetails({ collection, record }) {
  if (collection === "orders") return (
    <div className="admin-record-details">
      <ul>{record.items.map(item => <li key={item.id}><span>{item.quantity} × {item.name}</span><strong>{money(item.subtotal)}</strong></li>)}</ul>
      <div className="admin-order-total"><span>Order total</span><strong>{money(record.total)}</strong></div>
    </div>
  );
  return (
    <div className="admin-record-details">
      <strong>{record.name}</strong>
      <p className="admin-email">{record.email}</p>
      {collection === "reservations" ? <p>{record.date} · {record.time} · {record.guests} {record.guests === 1 ? "guest" : "guests"}</p> : <p className="admin-message">{record.message}</p>}
    </div>
  );
}

function AdminPage() {
  const [records, setRecords] = useState(null);
  const [collection, setCollection] = useState("orders");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const refresh = async () => {
    setLoading(true);
    setError("");
    try { setRecords(await fetchAdminRecords()); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { refresh(); }, []);

  const changeStatus = async (record, status) => {
    setSaving(record.id);
    setError("");
    setNotice("");
    try {
      const updated = await updateAdminStatus(collection, record.id, status);
      setRecords(current => ({ ...current, [collection]: current[collection].map(entry => entry.id === updated.id ? updated : entry) }));
      setNotice("Updated record " + record.id.slice(0, 8) + " to " + stateLabel(status) + ".");
    } catch (err) { setError(err.message); }
    finally { setSaving(null); }
  };
  const visible = records?.[collection].filter(record => filter === "all" || record.adminStatus === filter) || [];

  return (
    <section className="section shell admin-page">
      <Link to="/" className="text-link back-link"><FiArrowLeft /> Back to website</Link>
      <div className="admin-heading">
        <div><h1>Admin dashboard</h1><p>Manage local demo records. Updates are stored on this computer.</p></div>
        <button className="button secondary" onClick={refresh} disabled={loading || Boolean(saving)}><FiRefreshCw /> {loading ? "Loading…" : "Refresh"}</button>
      </div>
      <div className="admin-summary" role="group" aria-label="Record categories">
        {Object.entries(adminCollections).map(([key, config]) => {
          const Icon = icons[key];
          return <button key={key} className={"admin-stat" + (collection === key ? " selected" : "")} aria-pressed={collection === key} disabled={Boolean(saving)} onClick={() => { setCollection(key); setFilter("all"); setNotice(""); }}>
            <Icon /><span>{config.label}<strong>{records ? records[key].length : "–"}</strong></span>
          </button>;
        })}
      </div>
      <div className="admin-list-heading">
        <h2>{adminCollections[collection].label}</h2>
        <label>Status <select value={filter} onChange={e => setFilter(e.target.value)} disabled={Boolean(saving)}><option value="all">All statuses</option>{adminCollections[collection].states.map(status => <option key={status} value={status}>{stateLabel(status)}</option>)}</select></label>
      </div>
      {error && <p className="form-status form-error" role="alert">{error}</p>}
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      {loading && <p className="admin-empty" role="status">Loading local records…</p>}
      {!loading && records && !visible.length && <p className="admin-empty">No {filter === "all" ? "records" : "records with this status"} yet.</p>}
      {!loading && visible.length > 0 && <div className="admin-records">
        {visible.map(record => (
          <article className="admin-record" key={record.id}>
            <div className="admin-record-header"><div><strong>#{record.id.slice(0, 8)}</strong><p>{formatDate(record.createdAt)}</p></div><span className="admin-state">{stateLabel(record.adminStatus)}</span></div>
            <RecordDetails collection={collection} record={record} />
            <label className="admin-action">Update status <select aria-label={"Status for " + record.id.slice(0, 8)} value={record.adminStatus} disabled={Boolean(saving)} onChange={e => changeStatus(record, e.target.value)}>{adminCollections[collection].states.map(status => <option key={status} value={status}>{stateLabel(status)}</option>)}</select></label>
          </article>
        ))}
      </div>}
      <p className="admin-footnote">Local administration only. Status changes do not send notifications, confirm real bookings or dispatch orders.</p>
    </section>
  );
}
export default AdminPage;



