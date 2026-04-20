import { useState } from 'react';
import { getMonthYearStr } from '../utils/format';

const AttendanceCalendar = ({ records, year, month }) => {
  const [selectedDate, setSelectedDate] = useState(null);

  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDay = new Date(year, month - 1, 1).getDay();
  
  const monthPrefix = `${year}-${String(month).padStart(2, '0')}`;
  
  const getStatusForDate = (day) => {
    const dateStr = `${monthPrefix}-${String(day).padStart(2, '0')}`;
    const record = records.find(r => r.date === dateStr);
    return record ? record.status : null;
  };

  const getRecordForDate = (day) => {
    const dateStr = `${monthPrefix}-${String(day).padStart(2, '0')}`;
    return records.find(r => r.date === dateStr);
  };

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} style={{ padding: '1rem' }}></div>);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const status = getStatusForDate(d);
    let dotColor = 'transparent';
    if (status === 'present') dotColor = 'var(--success)';
    else if (status === 'halfday') dotColor = 'var(--warning)';
    else if (status === 'absent') dotColor = 'var(--danger)';
    else if (status === 'incomplete') dotColor = 'var(--text-muted)';

    days.push(
      <div 
        key={`day-${d}`} 
        style={{ 
          padding: '1rem', 
          border: '1px solid #e9ecef', 
          textAlign: 'center',
          cursor: 'pointer',
          position: 'relative'
        }}
        onClick={() => setSelectedDate(d)}
      >
        <div>{d}</div>
        <div style={{
          width: '8px', height: '8px', borderRadius: '50%', 
          backgroundColor: dotColor, margin: '0.5rem auto 0'
        }}></div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', backgroundColor: '#e9ecef', border: '1px solid #e9ecef' }}>
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
          <div key={d} style={{ backgroundColor: 'white', padding: '0.5rem', textAlign: 'center', fontWeight: 'bold' }}>{d}</div>
        ))}
        {days.map((day, idx) => (
          <div key={idx} style={{ backgroundColor: 'white' }}>{day}</div>
        ))}
      </div>

      {selectedDate && (
        <div className="card" style={{ marginTop: '1rem' }}>
          <h4>Details for {selectedDate}</h4>
          {(() => {
            const record = getRecordForDate(selectedDate);
            if (!record) return <p>No record found.</p>;
            const { punches } = record;
            return (
              <ul>
                <li>Morning In: {punches.morningIn ? new Date(punches.morningIn).toLocaleTimeString() : 'Pending'}</li>
                <li>Afternoon Out: {punches.afternoonOut ? new Date(punches.afternoonOut).toLocaleTimeString() : 'Pending'}</li>
                <li>Afternoon In: {punches.afternoonIn ? new Date(punches.afternoonIn).toLocaleTimeString() : 'Pending'}</li>
                <li>Night Out: {punches.nightOut ? new Date(punches.nightOut).toLocaleTimeString() : 'Pending'}</li>
                <li>Status: <strong style={{textTransform: 'capitalize'}}>{record.status}</strong></li>
              </ul>
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default AttendanceCalendar;
