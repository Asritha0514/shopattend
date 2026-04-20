import { NavLink, useNavigate } from 'react-router-dom';
import { clearSession } from '../utils/storage';

const StaffNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate('/login');
  };

  return (
    <nav className="navbar no-print">
      <div className="navbar-brand">ShopAttend</div>
      <div className="navbar-links">
        <NavLink to="/staff/home">Home</NavLink>
        <NavLink to="/staff/attendance">Attendance</NavLink>
        <NavLink to="/staff/salary">Salary</NavLink>
        <NavLink to="/staff/history">History</NavLink>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default StaffNavbar;
