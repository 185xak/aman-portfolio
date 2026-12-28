import { useEffect } from 'react';
import './DeleteConfirm.css';

export default function DeleteConfirm({ project, onCancel, onConfirm, busy }) {
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onCancel(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  return (
    <div className="dc-overlay" role="dialog" aria-modal="true" onClick={onCancel}>
      <div className="dc-modal" onClick={e => e.stopPropagation()}>
        <h3 className="dc-modal__title">Delete project?</h3>
        <p className="dc-modal__body">
          This will permanently remove <strong>{project.title}</strong> and its images.
          The public site will update immediately. This cannot be undone.
        </p>
        <div className="dc-modal__actions">
          <button className="admin-btn admin-btn--ghost" onClick={onCancel} type="button" disabled={busy}>
            Cancel
          </button>
          <button className="admin-btn admin-btn--danger" onClick={onConfirm} type="button" disabled={busy}>
            {busy ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}