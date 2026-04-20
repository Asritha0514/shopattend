import { useState, useEffect } from 'react';
import { getSession, getEmployees, getAttendance } from '../../utils/storage';
import { calculateSalary } from '../../utils/salary';
import { formatCurrency, getMonthYearStr, getCurrentDateStr } from '../../utils/format';

const StaffSalary = () => {
  const session = getSession();
  const [month, setMonth] = useState(getMonthYearStr(getCurrentDateStr()));
  const [salaryData, setSalaryData] = useState(null);

  useEffect(() => {
    const emps = getEmployees();
    const emp = emps.find(e => e.id === session.userId);
    const atts = getAttendance();
    
    if (emp) {
      const data = calculateSalary(emp, atts, month);
      setSalaryData({ ...data, monthlySalary: emp.monthlySalary });
    }
  }, [month]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>My Salary</h2>
        <input 
          type="month" 
          className="form-control" 
          style={{ width: 'auto' }}
          value={month} 
          onChange={e => setMonth(e.target.value)} 
        />
      </div>

      {salaryData && (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h3 className="card-title" style={{ borderBottom: '1px solid #e9ecef', paddingBottom: '1rem' }}>
            Salary Details - {new Date(month + '-01').toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h3>
          
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2.5', fontSize: '1.1rem' }}>
            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Base Monthly Salary:</span> <strong>{formatCurrency(salaryData.monthlySalary)}</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Daily Rate:</span> <strong>{formatCurrency(salaryData.dailyRate)}</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Days Present:</span> <strong>{salaryData.presentDays}</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Half Days:</span> <strong>{salaryData.halfDays}</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Days Absent:</span> <strong>{salaryData.absentDays}</strong>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px dashed #ced4da', marginTop: '1rem', paddingTop: '1rem', fontSize: '1.3rem' }}>
              <span>Earned This Month:</span> <strong style={{ color: 'var(--primary)' }}>{formatCurrency(salaryData.earned)}</strong>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default StaffSalary;
