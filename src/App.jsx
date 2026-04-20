import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { initSeedData } from './data/seed';
import { getSession } from './utils/storage';

import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

import OwnerLayout from './pages/owner/OwnerLayout';
import Overview from './pages/owner/Overview';
import StaffManagement from './pages/owner/StaffManagement';
import AttendanceView from './pages/owner/AttendanceView';
import SalaryView from './pages/owner/SalaryView';
import Reports from './pages/owner/Reports';

import StaffLayout from './pages/staff/StaffLayout';
import StaffHome from './pages/staff/StaffHome';
import StaffAttendance from './pages/staff/StaffAttendance';
import StaffSalary from './pages/staff/StaffSalary';
import StaffHistory from './pages/staff/StaffHistory';

function App() {
  useEffect(() => {
    initSeedData();
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route path="/" element={<RootRedirect />} />

      <Route path="/owner" element={<ProtectedRoute allowedRole="owner"><OwnerLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<Overview />} />
        <Route path="staff" element={<StaffManagement />} />
        <Route path="attendance" element={<AttendanceView />} />
        <Route path="salary" element={<SalaryView />} />
        <Route path="reports" element={<Reports />} />
      </Route>

      <Route path="/staff" element={<ProtectedRoute allowedRole="staff"><StaffLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<StaffHome />} />
        <Route path="attendance" element={<StaffAttendance />} />
        <Route path="salary" element={<StaffSalary />} />
        <Route path="history" element={<StaffHistory />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

const RootRedirect = () => {
  const session = getSession();
  if (!session) return <Navigate to="/login" replace />;
  if (session.role === 'owner') return <Navigate to="/owner" replace />;
  return <Navigate to="/staff" replace />;
};

export default App;
