import { NavLink, useNavigate } from 'react-router-dom';
import { clearSession } from '../utils/storage';

const OwnerNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate('/login');
  };

  return (
    <nav className="navbar no-print">
      <div className="navbar-brand">ShopAttend</div>
      <div className="navbar-links">
        <NavLink to="/owner/overview">Overview</NavLink>
        <NavLink to="/owner/staff">Staff</NavLink>
        <NavLink to="/owner/attendance">Attendance</NavLink>
        <NavLink to="/owner/salary">Salary</NavLink>
        <NavLink to="/owner/reports">Reports</NavLink>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default OwnerNavbar;
