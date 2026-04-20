import { Outlet } from 'react-router-dom';
import StaffNavbar from '../../components/StaffNavbar';

const StaffLayout = () => {
  return (
    <div className="app-container">
      <StaffNavbar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default StaffLayout;
