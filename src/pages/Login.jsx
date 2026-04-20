import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmployees, setSession } from '../utils/storage';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (username === 'owner' && password === 'shop@123') {
      setSession({ userId: 'owner', role: 'owner', name: 'Owner' });
      navigate('/owner');
      return;
    }

    const employees = getEmployees();
    const staff = employees.find(
      emp => emp.username === username && emp.password === password && emp.active
    );

    if (staff) {
      setSession({ userId: staff.id, role: 'staff', name: staff.name });
      navigate('/staff');
    } else {
      setError('Invalid credentials or inactive account');
    }
  };

  return (
    <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--bg-dark)' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <h2 style={{ textAlign: 'center', color: 'var(--primary)', marginBottom: '1.5rem' }}>ShopAttend Login</h2>
        {error && <div className="badge badge-danger" style={{ display: 'block', textAlign: 'center', marginBottom: '1rem' }}>{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input 
              type="text" 
              className="form-control" 
              value={username} 
              onChange={e => setUsername(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-control" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
