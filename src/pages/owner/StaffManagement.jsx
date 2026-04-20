import { useState, useEffect } from 'react';
import { getEmployees, setEmployees } from '../../utils/storage';
import { formatCurrency, formatDate } from '../../utils/format';

const StaffManagement = () => {
  const [employees, setStaff] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    id: '', name: '', role: '', phone: '', monthlySalary: '', joinedOn: ''
  });

  useEffect(() => {
    setStaff(getEmployees());
  }, []);

  const saveToStorage = (data) => {
    setStaff(data);
    setEmployees(data);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isEdit = !!formData.id;
    let updatedStaff = [...employees];

    if (isEdit) {
      updatedStaff = updatedStaff.map(emp => 
        emp.id === formData.id ? { ...emp, ...formData } : emp
      );
    } else {
      const newEmp = {
        ...formData,
        id: `emp-${Date.now()}`,
        active: true,
        username: formData.name.toLowerCase().trim(),
        password: formData.phone
      };
      updatedStaff.push(newEmp);
    }

    saveToStorage(updatedStaff);
    setShowForm(false);
    setFormData({ id: '', name: '', role: '', phone: '', monthlySalary: '', joinedOn: '' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      saveToStorage(employees.filter(emp => emp.id !== id));
    }
  };

  const handleToggleActive = (id) => {
    const updated = employees.map(emp => 
      emp.id === id ? { ...emp, active: !emp.active } : emp
    );
    saveToStorage(updated);
  };

  const handleEdit = (emp) => {
    setFormData(emp);
    setShowForm(true);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Staff Management</h2>
        <button className="btn btn-primary" onClick={() => {
          setFormData({ id: '', name: '', role: '', phone: '', monthlySalary: '', joinedOn: '' });
          setShowForm(!showForm);
        }}>
          {showForm ? 'Cancel' : 'Add Employee'}
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h3 className="card-title">{formData.id ? 'Edit Employee' : 'Add New Employee'}</h3>
          <form onSubmit={handleSubmit} className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="form-control" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <input className="form-control" required value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-control" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Monthly Salary</label>
              <input className="form-control" type="number" required value={formData.monthlySalary} onChange={e => setFormData({...formData, monthlySalary: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Joined Date</label>
              <input className="form-control" type="date" required value={formData.joinedOn} onChange={e => setFormData({...formData, joinedOn: e.target.value})} />
            </div>
            <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button type="submit" className="btn btn-success" style={{ width: '100%' }}>Save Employee</button>
            </div>
          </form>
        </div>
      )}

      <div className="card table-responsive">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Phone</th>
              <th>Salary</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td><strong>{emp.name}</strong><br/><small className="text-muted">@{emp.username}</small></td>
                <td>{emp.role}</td>
                <td>{emp.phone}</td>
                <td>{formatCurrency(emp.monthlySalary)}</td>
                <td>{formatDate(emp.joinedOn)}</td>
                <td>
                  <span className={`badge ${emp.active ? 'badge-success' : 'badge-danger'}`}>
                    {emp.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <button className="btn btn-warning" style={{ marginRight: '0.5rem', padding: '0.2rem 0.5rem' }} onClick={() => handleEdit(emp)}>Edit</button>
                  <button className="btn btn-danger" style={{ marginRight: '0.5rem', padding: '0.2rem 0.5rem' }} onClick={() => handleDelete(emp.id)}>Delete</button>
                  <button className="btn btn-secondary" style={{ padding: '0.2rem 0.5rem' }} onClick={() => handleToggleActive(emp.id)}>
                    Toggle
                  </button>
                </td>
              </tr>
            ))}
            {employees.length === 0 && (
              <tr><td colSpan="7" style={{ textAlign: 'center' }}>No staff found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffManagement;
