import { useCallback, useEffect, useState } from 'react';
import { isAuthenticated, logout } from '../services/adminAuth.js';
import {
  getAllProjects,
  createProject,
  updateProject,
  deleteProject,
  subscribeProjects,
  isLocalDemoMode,
  resetDemoData
} from '../services/projectService.js';
import AdminLogin from '../components/admin/AdminLogin.jsx';
import AdminHeader from '../components/admin/AdminHeader.jsx';
import AdminProjectList from '../components/admin/AdminProjectList.jsx';
import ProjectForm from '../components/admin/ProjectForm.jsx';
import DeleteConfirm from '../components/admin/DeleteConfirm.jsx';
import './Admin.css';

export default function Admin() {
  const [authed, setAuthed] = useState(isAuthenticated());

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} />;
  }

  return <AdminDashboard onLogout={() => { logout(); setAuthed(false); }} />;
}

function AdminDashboard({ onLogout }) {
  const [view, setView] = useState('list'); // 'list' | 'form'
  const [editingProject, setEditingProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const localMode = isLocalDemoMode();

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  }, []);

  const reload = useCallback(() => {
    setLoading(true);
    getAllProjects()
      .then(data => { setProjects(data || []); setError(null); })
      .catch(err => { setError(err.message || 'Could not load projects.'); })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    reload();
    return subscribeProjects(reload);
  }, [reload]);

  const openAddForm = () => {
    setEditingProject(null);
    setView('form');
  };

  const openEditForm = project => {
    setEditingProject(project);
    setView('form');
  };

  const closeForm = () => {
    setEditingProject(null);
    setView('list');
  };

  const handleSave = async payload => {
    if (editingProject && editingProject.id) {
      await updateProject(editingProject.id, payload);
      showToast('Project updated.');
    } else {
      await createProject(payload);
      showToast('Project created.');
    }
    closeForm();
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProject(deleteTarget.id);
      showToast(`Deleted "${deleteTarget.title}".`);
      setDeleteTarget(null);
    } catch (err) {
      showToast(err.message || 'Could not delete project.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleResetDemo = async () => {
    if (!window.confirm('Reset demo data? This replaces all current projects with the 12 sample projects.')) return;
    try {
      await resetDemoData();
      showToast('Demo data reset.');
    } catch (err) {
      showToast(err.message || 'Could not reset.', 'error');
    }
  };

  return (
    <div className="admin-page">
      <AdminHeader
        isLocalDemo={localMode}
        onAddNew={openAddForm}
        onResetDemo={handleResetDemo}
        onLogout={onLogout}
        showAddButton={view === 'list'}
      />

      {error ? (
        <div className="pf__save-error" style={{ marginBottom: 16 }}>{error}</div>
      ) : null}

      {view === 'form' ? (
        <ProjectForm
          project={editingProject}
          onSave={handleSave}
          onCancel={closeForm}
        />
      ) : (
        <AdminProjectList
          projects={projects}
          loading={loading}
          onEdit={openEditForm}
          onDelete={project => setDeleteTarget(project)}
        />
      )}

      {deleteTarget ? (
        <DeleteConfirm
          project={deleteTarget}
          busy={deleting}
          onCancel={() => { if (!deleting) setDeleteTarget(null); }}
          onConfirm={handleDeleteConfirm}
        />
      ) : null}

      {toast ? (
        <div className={`admin-toast admin-toast--${toast.type}`}>
          {toast.message}
        </div>
      ) : null}
    </div>
  );
}