import { useEffect, useState } from 'react';
import SummaryCard from '../../components/SummaryCard';
import { getEmployees, getAttendance } from '../../utils/storage';
import { formatCurrency, getCurrentDateStr } from '../../utils/format';

const Overview = () => {
  const [stats, setStats] = useState({
    totalStaff: 0,
    activeStaff: 0,
    todayPresent: 0,
    todayAbsent: 0,
    totalSalaryPayable: 0
  });

  const [recentPunches, setRecentPunches] = useState([]);
  const [notPunched, setNotPunched] = useState([]);

  useEffect(() => {
    const employees = getEmployees();
    const attendance = getAttendance();
    const today = getCurrentDateStr();
    
    const activeStaff = employees.filter(e => e.active);
    
    const todayRecords = attendance.filter(a => a.date === today);
    
    let presentCount = 0;
    todayRecords.forEach(r => {
      if (r.status === 'present' || r.status === 'halfday' || r.status === 'incomplete') {
        presentCount++;
      }
    });

    const absentCount = activeStaff.length - presentCount;

    const totalSalary = activeStaff.reduce((sum, emp) => sum + Number(emp.monthlySalary), 0);

    setStats({
      totalStaff: employees.length,
      activeStaff: activeStaff.length,
      todayPresent: presentCount,
      todayAbsent: absentCount,
      totalSalaryPayable: totalSalary
    });

    let allPunches = [];
    todayRecords.forEach(r => {
      const emp = employees.find(e => e.id === r.staffId);
      if (!emp) return;
      if (r.punches.morningIn) allPunches.push({ name: emp.name, type: 'Morning In', time: new Date(r.punches.morningIn) });
      if (r.punches.afternoonOut) allPunches.push({ name: emp.name, type: 'Afternoon Out', time: new Date(r.punches.afternoonOut) });
      if (r.punches.afternoonIn) allPunches.push({ name: emp.name, type: 'Afternoon In', time: new Date(r.punches.afternoonIn) });
      if (r.punches.nightOut) allPunches.push({ name: emp.name, type: 'Night Out', time: new Date(r.punches.nightOut) });
    });

    allPunches.sort((a, b) => b.time - a.time);
    setRecentPunches(allPunches.slice(0, 10));

    const punchedIds = todayRecords.filter(r => r.punches.morningIn).map(r => r.staffId);
    const notPunchedToday = activeStaff.filter(emp => !punchedIds.includes(emp.id));
    setNotPunched(notPunchedToday);

  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Owner Overview</h2>
      
      <div className="grid grid-4" style={{ marginBottom: '2rem' }}>
        <SummaryCard title="Total Staff" value={stats.totalStaff} color="primary" />
        <SummaryCard title="Active Staff" value={stats.activeStaff} color="success" />
        <SummaryCard title="Present Today" value={stats.todayPresent} color="warning" />
        <SummaryCard title="Absent Today" value={stats.todayAbsent} color="danger" />
      </div>
      
      <div className="grid grid-2">
        <div className="card">
          <h3 className="card-title">Recent Punches Today</h3>
          {recentPunches.length === 0 ? <p>No punches yet.</p> : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {recentPunches.map((p, idx) => (
                <li key={idx} style={{ padding: '0.5rem 0', borderBottom: '1px solid #e9ecef' }}>
                  <strong>{p.name}</strong> - {p.type} at {p.time.toLocaleTimeString()}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <h3 className="card-title">Not Punched In Yet</h3>
          {notPunched.length === 0 ? <p>Everyone has punched in!</p> : (
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {notPunched.map(emp => (
                <span key={emp.id} className="badge badge-secondary">{emp.name}</span>
              ))}
            </div>
          )}
          <h3 className="card-title" style={{ marginTop: '2rem' }}>Total Salary Payable (Estimate)</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
            {formatCurrency(stats.totalSalaryPayable)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
