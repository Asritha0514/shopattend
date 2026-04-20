import { useState, useEffect } from 'react';
import { getEmployees, getAttendance } from '../../utils/storage';
import { formatCurrency, getMonthYearStr, getCurrentDateStr } from '../../utils/format';
import { calculateSalary } from '../../utils/salary';

const SalaryView = () => {
  const [month, setMonth] = useState(getMonthYearStr(getCurrentDateStr()));
  const [employees, setStaff] = useState([]);
  const [attendance, setAtt] = useState([]);

  useEffect(() => {
    setStaff(getEmployees());
    setAtt(getAttendance());
  }, []);

  const activeStaff = employees.filter(e => e.active);
  
  let totalPayable = 0;
  
  const salaryData = activeStaff.map(emp => {
    const data = calculateSalary(emp, attendance, month);
    totalPayable += data.earned;
    return { emp, ...data };
  });

  return (
    <div>
      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Monthly Salary</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input 
            type="month" 
            className="form-control" 
            style={{ width: 'auto' }}
            value={month} 
            onChange={e => setMonth(e.target.value)} 
          />
          <button className="btn btn-primary" onClick={() => window.print()}>Print</button>
        </div>
      </div>

      <div className="card table-responsive">
        <h3 className="print-only" style={{ display: 'none', marginBottom: '1rem' }}>
          Salary Report - {month}
        </h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Monthly Salary</th>
              <th>Present Days</th>
              <th>Half Days</th>
              <th>Absent Days</th>
              <th>Earned (₹)</th>
            </tr>
          </thead>
          <tbody>
            {salaryData.map(({ emp, presentDays, halfDays, absentDays, earned }) => (
              <tr key={emp.id}>
                <td><strong>{emp.name}</strong></td>
                <td>{emp.role}</td>
                <td>{formatCurrency(emp.monthlySalary)}</td>
                <td>{presentDays}</td>
                <td>{halfDays}</td>
                <td>{absentDays}</td>
                <td><strong>{formatCurrency(earned)}</strong></td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ backgroundColor: '#f8f9fa' }}>
              <td colSpan="6" style={{ textAlign: 'right', fontWeight: 'bold' }}>Total Payable:</td>
              <td style={{ fontSize: '1.2rem', color: 'var(--primary)', fontWeight: 'bold' }}>{formatCurrency(totalPayable)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <style>{`
        @media print {
          .print-only { display: block !important; }
        }
      `}</style>
    </div>
  );
};

export default SalaryView;
