import { Link } from 'react-router-dom';
import { ArrowUpRight, LogOut, Plus, RotateCcw } from 'lucide-react';
import './AdminHeader.css';

export default function AdminHeader({
  isLocalDemo,
  onAddNew,
  onResetDemo,
  onLogout,
  showAddButton = true
}) {
  return (
    <header className="admin-header">
      <div className="admin-header__brand">
        <h1 className="admin-header__title">Admin</h1>
        {isLocalDemo ? (
          <span className="admin-header__badge" title="Projects are stored in your browser's localStorage">
            Local demo mode
          </span>
        ) : null}
      </div>
      <div className="admin-header__actions">
        {showAddButton ? (
          <button className="admin-btn admin-btn--primary" onClick={onAddNew} type="button">
            <Plus size={16} /> Add Project
          </button>
        ) : null}
        {isLocalDemo ? (
          <button className="admin-btn admin-btn--ghost" onClick={onResetDemo} type="button" title="Reset to sample projects">
            <RotateCcw size={16} /> Reset demo data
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