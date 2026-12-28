import { Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <div className="admin-shell">
      <Outlet />
    </div>
  );
}