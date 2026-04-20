import { Outlet } from 'react-router-dom';
import OwnerNavbar from '../../components/OwnerNavbar';

const OwnerLayout = () => {
  return (
    <div className="app-container">
      <OwnerNavbar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default OwnerLayout;
