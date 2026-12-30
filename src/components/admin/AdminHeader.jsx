import { Link } from 'react-router-dom';
import { ArrowUpRight, LogOut, Plus } from 'lucide-react';
import './AdminHeader.css';

export default function AdminHeader({
  onAddNew,
  onLogout,
  showAddButton = true
}) {
  return (
    <header className="admin-header">
      <div className="admin-header__brand">
        <h1 className="admin-header__title">Admin</h1>
      </div>
      <div className="admin-header__actions">
        {showAddButton ? (
          <button className="admin-btn admin-btn--primary" onClick={onAddNew} type="button">
            <Plus size={16} /> Add Project
          </button>
        ) : null}
        <Link to="/" className="admin-btn admin-btn--ghost">
          View Site <ArrowUpRight size={14} />
        </Link>
        <button className="admin-btn admin-btn--ghost" onClick={onLogout} type="button">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </header>
  );
}