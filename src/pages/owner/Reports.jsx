import { useState, useEffect } from 'react';
import { getEmployees, getAttendance } from '../../utils/storage';
import { getMonthYearStr, getCurrentDateStr, formatCurrency } from '../../utils/format';
import { calculateSalary } from '../../utils/salary';

const Reports = () => {
  const [month, setMonth] = useState(getMonthYearStr(getCurrentDateStr()));
  const [stats, setStats] = useState({
    totalPresentDays: 0,
    totalPaid: 0,
    bestEmployee: null,
    worstEmployee: null
  });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const employees = getEmployees().filter(e => e.active);
    const attendance = getAttendance();
    
    let totalPresent = 0;
    let totalPaid = 0;
    let empStats = [];

    employees.forEach(emp => {
      const sal = calculateSalary(emp, attendance, month);
      const parts = month.split('-');
      const totalDaysInMonth = new Date(parseInt(parts[0]), parseInt(parts[1]), 0).getDate();
      
      const attendancePercent = ((sal.presentDays + (sal.halfDays * 0.5)) / totalDaysInMonth) * 100;
      
      totalPresent += sal.presentDays + (sal.halfDays * 0.5);
      totalPaid += sal.earned;

      empStats.push({
        name: emp.name,
        percent: Math.round(attendancePercent),
        earned: sal.earned
      });
    });

    empStats.sort((a, b) => b.percent - a.percent);
    
    setStats({
      totalPresentDays: totalPresent,
      totalPaid: totalPaid,
      bestEmployee: empStats.length > 0 ? empStats[0] : null,
      worstEmployee: empStats.length > 0 ? empStats[empStats.length - 1] : null
    });

    setChartData(empStats);

  }, [month]);

  const handleExportCSV = () => {
    const headers = ['Name', 'Attendance %', 'Earned'];
    const rows = chartData.map(d => [d.name, `${d.percent}%`, d.earned]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `report_${month}.csv`;
    link.click();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Monthly Reports</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input 
            type="month" 
            className="form-control" 
            style={{ width: 'auto' }}
            value={month} 
            onChange={e => setMonth(e.target.value)} 
          />
          <button className="btn btn-success" onClick={handleExportCSV}>Export CSV</button>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <h3 className="card-title">Summary</h3>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
            <li><strong>Total Present Days:</strong> {stats.totalPresentDays} days</li>
            <li><strong>Total Salary Paid:</strong> {formatCurrency(stats.totalPaid)}</li>
            <li><strong>Best Attendance:</strong> {stats.bestEmployee ? `${stats.bestEmployee.name} (${stats.bestEmployee.percent}%)` : 'N/A'}</li>
            <li><strong>Lowest Attendance:</strong> {stats.worstEmployee ? `${stats.worstEmployee.name} (${stats.worstEmployee.percent}%)` : 'N/A'}</li>
          </ul>
        </div>

        <div className="card">
          <h3 className="card-title">Attendance Percentage</h3>
          <div className="bar-chart">
            {chartData.map((data, idx) => (
              <div key={idx} className="bar-wrapper">
                <div 
                  className="bar" 
                  style={{ 
                    height: `${Math.max(data.percent, 5)}%`,
                    backgroundColor: data.percent > 80 ? 'var(--success)' : data.percent > 50 ? 'var(--warning)' : 'var(--danger)'
                  }}
                  title={`${data.name}: ${data.percent}%`}
                ></div>
                <div className="bar-label">{data.name.substring(0, 3)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
