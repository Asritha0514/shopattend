import { useState, useEffect } from 'react';
import { getEmployees, getAttendance, setAttendance } from '../../utils/storage';
import { getCurrentDateStr, formatTime } from '../../utils/format';

const AttendanceView = () => {
  const [date, setDate] = useState(getCurrentDateStr());
  const [employees, setStaff] = useState([]);
  const [attendance, setAtt] = useState([]);

  useEffect(() => {
    setStaff(getEmployees());
    setAtt(getAttendance());
  }, []);

  const getRecord = (empId) => {
    return attendance.find(a => a.staffId === empId && a.date === date);
  };

  const handleOverride = (empId, newStatus) => {
    let allAtt = [...attendance];
    let recordIndex = allAtt.findIndex(a => a.staffId === empId && a.date === date);
    
    if (recordIndex >= 0) {
      allAtt[recordIndex].status = newStatus;
    } else {
      allAtt.push({
        id: Date.now().toString(),
        staffId: empId,
        date: date,
        punches: { morningIn: null, afternoonOut: null, afternoonIn: null, nightOut: null },
        hoursWorked: 0,
        status: newStatus
      });
    }

    setAtt(allAtt);
    setAttendance(allAtt);
  };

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
        <h2>Daily Attendance</h2>
        <input 
          type="date" 
          className="form-control" 
          style={{ width: 'auto' }}
          value={date} 
          onChange={e => setDate(e.target.value)} 
        />
      </div>

      <div className="card table-responsive">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Morning In</th>
              <th>Afternoon Out</th>
              <th>Afternoon In</th>
              <th>Night Out</th>
              <th>Hours</th>
              <th>Status</th>
              <th>Override</th>
            </tr>
          </thead>
          <tbody>
            {employees.filter(e => e.active).map(emp => {
              const record = getRecord(emp.id);
              const punches = record ? record.punches : {};
              const currentStatus = record ? record.status : 'absent';
              
              return (
                <tr key={emp.id}>
                  <td><strong>{emp.name}</strong></td>
                  <td>{formatTime(punches.morningIn)}</td>
                  <td>{formatTime(punches.afternoonOut)}</td>
                  <td>{formatTime(punches.afternoonIn)}</td>
                  <td>{formatTime(punches.nightOut)}</td>
                  <td>{record ? record.hoursWorked : 0}</td>
                  <td>{getStatusBadge(currentStatus)}</td>
                  <td>
                    <select 
                      className="form-control" 
                      style={{ padding: '0.2rem', width: 'auto' }}
                      value={currentStatus}
                      onChange={(e) => handleOverride(emp.id, e.target.value)}
                    >
                      <option value="present">Present</option>
                      <option value="halfday">Half Day</option>
                      <option value="absent">Absent</option>
                      <option value="incomplete">Incomplete</option>
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceView;
