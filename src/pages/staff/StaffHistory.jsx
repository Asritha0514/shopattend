import { useState, useEffect } from 'react';
import { getSession, getAttendance } from '../../utils/storage';
import { formatTime, formatDate, getMonthYearStr, getCurrentDateStr } from '../../utils/format';

const StaffHistory = () => {
  const session = getSession();
  const [month, setMonth] = useState(getMonthYearStr(getCurrentDateStr()));
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const allAtt = getAttendance();
    let myRecords = allAtt.filter(a => a.staffId === session.userId && a.date.startsWith(month));
    myRecords.sort((a, b) => new Date(b.date) - new Date(a.date));
    setRecords(myRecords);
  }, [month]);

  const getStatusBadge = (status) => {
    if (status === 'present') return <span className="badge badge-success">Present</span>;
    if (status === 'halfday') return <span className="badge badge-warning">Half Day</span>;
    if (status === 'absent') return <span className="badge badge-danger">Absent</span>;
    if (status === 'incomplete') return <span className="badge badge-secondary">Incomplete</span>;
    return <span className="badge badge-danger">Absent</span>;
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Punch History</h2>
        <input 
          type="month" 
          className="form-control" 
          style={{ width: 'auto' }}
          value={month} 
          onChange={e => setMonth(e.target.value)} 
        />
      </div>

      <div className="card table-responsive">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Morning In</th>
              <th>Afternoon Out</th>
              <th>Afternoon In</th>
              <th>Night Out</th>
              <th>Hours</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map(record => (
              <tr key={record.id}>
                <td><strong>{formatDate(record.date)}</strong></td>
                <td>{formatTime(record.punches.morningIn)}</td>
                <td>{formatTime(record.punches.afternoonOut)}</td>
                <td>{formatTime(record.punches.afternoonIn)}</td>
                <td>{formatTime(record.punches.nightOut)}</td>
                <td>{record.hoursWorked}</td>
                <td>{getStatusBadge(record.status)}</td>
              </tr>
            ))}
            {records.length === 0 && (
              <tr><td colSpan="7" style={{ textAlign: 'center' }}>No records found for this month</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffHistory;
