import { useState, useEffect } from 'react';
import AttendanceCalendar from '../../components/AttendanceCalendar';
import { getSession, getAttendance } from '../../utils/storage';

const StaffAttendance = () => {
  const session = getSession();
  const [records, setRecords] = useState([]);
  
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);

  useEffect(() => {
    const allAtt = getAttendance();
    const myRecords = allAtt.filter(a => a.staffId === session.userId);
    setRecords(myRecords);
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>My Attendance</h2>
      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <button className="btn btn-secondary" onClick={() => {
            if (month === 1) { setMonth(12); setYear(year - 1); }
            else setMonth(month - 1);
          }}>&larr; Prev</button>
          <h3 style={{ margin: 0 }}>
            {new Date(year, month - 1).toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h3>
          <button className="btn btn-secondary" onClick={() => {
            if (month === 12) { setMonth(1); setYear(year + 1); }
            else setMonth(month + 1);
          }}>Next &rarr;</button>
        </div>
        <AttendanceCalendar records={records} year={year} month={month} />
      </div>
    </div>
  );
};

export default StaffAttendance;
