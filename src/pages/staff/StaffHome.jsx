import { useState, useEffect } from 'react';
import { getSession, getEmployees, getAttendance } from '../../utils/storage';
import { punch } from '../../utils/attendance';
import { getCurrentDateStr, getMonthYearStr, formatCurrency } from '../../utils/format';
import { calculateSalary } from '../../utils/salary';
import PunchButton from '../../components/PunchButton';
import SummaryCard from '../../components/SummaryCard';

const StaffHome = () => {
  const session = getSession();
  const [employee, setEmployee] = useState(null);
  const [todayRecord, setTodayRecord] = useState(null);
  const [monthStats, setMonthStats] = useState({ present: 0, half: 0, absent: 0, earned: 0 });

  const loadData = () => {
    const emps = getEmployees();
    const emp = emps.find(e => e.id === session.userId);
    setEmployee(emp);

    const atts = getAttendance();
    const todayStr = getCurrentDateStr();
    const todayRec = atts.find(a => a.staffId === session.userId && a.date === todayStr);
    setTodayRecord(todayRec);

    if (emp) {
      const sal = calculateSalary(emp, atts, getMonthYearStr(todayStr));
      setMonthStats({
        present: sal.presentDays,
        half: sal.halfDays,
        absent: sal.absentDays,
        earned: sal.earned
      });
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, []);

  const handlePunch = (slot) => {
    punch(session.userId, slot);
    loadData();
  };

  if (!employee) return <div>Loading...</div>;

  const punches = todayRecord ? todayRecord.punches : { morningIn: null, afternoonOut: null, afternoonIn: null, nightOut: null };
  const hoursWorked = todayRecord ? todayRecord.hoursWorked : 0;

  let nextSlot = 1;
  if (punches.morningIn) nextSlot = 2;
  if (punches.afternoonOut) nextSlot = 3;
  if (punches.afternoonIn) nextSlot = 4;
  if (punches.nightOut) nextSlot = 5;

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', textTransform: 'capitalize' }}>Good morning, {session.name}</h2>

      <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <h3 className="card-title">Today's Punch Status</h3>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
            <li><strong>Slot 1 (Morning Check-in):</strong> {punches.morningIn ? new Date(punches.morningIn).toLocaleTimeString() : 'Pending'}</li>
            <li><strong>Slot 2 (Afternoon Check-out):</strong> {punches.afternoonOut ? new Date(punches.afternoonOut).toLocaleTimeString() : 'Pending'}</li>
            <li><strong>Slot 3 (Afternoon Check-in):</strong> {punches.afternoonIn ? new Date(punches.afternoonIn).toLocaleTimeString() : 'Pending'}</li>
            <li><strong>Slot 4 (Night Check-out):</strong> {punches.nightOut ? new Date(punches.nightOut).toLocaleTimeString() : 'Pending'}</li>
          </ul>
          <div style={{ marginTop: '1rem', borderTop: '1px solid #e9ecef', paddingTop: '1rem' }}>
            <PunchButton slot={nextSlot} onPunch={handlePunch} disabled={nextSlot === 5} />
          </div>
        </div>

        <div className="grid" style={{ gap: '1.5rem', alignContent: 'start' }}>
          <div className="card" style={{ marginBottom: 0 }}>
            <h3 className="card-title">Hours Worked Today</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>{hoursWorked} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>hrs</span></div>
          </div>
          <div className="card" style={{ marginBottom: 0 }}>
            <h3 className="card-title">This Month Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div><strong>Present:</strong> {monthStats.present}</div>
              <div><strong>Half Day:</strong> {monthStats.half}</div>
              <div><strong>Absent:</strong> {monthStats.absent}</div>
              <div style={{ gridColumn: 'span 2', marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid #e9ecef' }}>
                <strong>Earned so far:</strong> <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>{formatCurrency(monthStats.earned)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffHome;
