import { useCallback, useEffect, useState } from 'react';
import { logout } from '../services/adminAuth.js';
import { supabase, isSupabaseConfigured } from '../services/supabase.js';
import {
  getAllProjects,
  createProject,
  updateProject,
  deleteProject,
  subscribeProjects
} from '../services/projectService.js';
import AdminLogin from '../components/admin/AdminLogin.jsx';
import AdminHeader from '../components/admin/AdminHeader.jsx';
import AdminProjectList from '../components/admin/AdminProjectList.jsx';
import ProjectForm from '../components/admin/ProjectForm.jsx';
import DeleteConfirm from '../components/admin/DeleteConfirm.jsx';
import './Admin.css';

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthReady(true);
      return undefined;
    }

    let alive = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!alive) return;
      setAuthed(Boolean(data.session));
      setAuthReady(true);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthed(Boolean(session));
      setAuthReady(true);
    });

    return () => {
      alive = false;
      subscription.unsubscribe();
    };
  }, []);

  if (!authReady) {
    return (
      <div className="admin-login-wrap">
        <div className="admin-page" style={{ maxWidth: 420 }}>
          <p className="apl-loading">Checking session…</p>
        </div>
      </div>
    );
  }

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} />;
  }

  return (
    <AdminDashboard
      onLogout={async () => {
        await logout();
        setAuthed(false);
      }}
    />
  );
}

function AdminDashboard({ onLogout }) {
  const [view, setView] = useState('list');
  const [editingProject, setEditingProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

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

  return (
    <div className="admin-page">
      <AdminHeader
        onAddNew={openAddForm}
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