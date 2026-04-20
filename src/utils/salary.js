export const calculateSalary = (employee, attendanceRecords, monthPrefix) => {
  const recordsForMonth = attendanceRecords.filter(r => 
    r.staffId === employee.id && r.date.startsWith(monthPrefix)
  );
  
  let presentDays = 0;
  let halfDays = 0;
  let absentDays = 0;

  recordsForMonth.forEach(record => {
    if (record.status === 'present') presentDays++;
    else if (record.status === 'halfday') halfDays++;
    else if (record.status === 'absent' || record.status === 'incomplete') absentDays++;
  });

  const dailyRate = employee.monthlySalary / 30;
  const daysWorked = presentDays + (halfDays * 0.5);
  const earned = dailyRate * daysWorked;

  return {
    dailyRate,
    presentDays,
    halfDays,
    absentDays,
    earned: Math.round(earned)
  };
};
