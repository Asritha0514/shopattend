import { getCurrentDateStr } from './format';
import { getAttendance, setAttendance } from './storage';

export const getHoursBetween = (startIso, endIso) => {
  if (!startIso || !endIso) return 0;
  const diffMs = new Date(endIso) - new Date(startIso);
  return diffMs / (1000 * 60 * 60);
};

export const calculateStatusAndHours = (punches) => {
  let hours = 0;
  
  if (punches.morningIn && punches.afternoonOut) {
    hours += getHoursBetween(punches.morningIn, punches.afternoonOut);
  }
  
  if (punches.afternoonIn && punches.nightOut) {
    hours += getHoursBetween(punches.afternoonIn, punches.nightOut);
  }

  let status = 'absent';
  if (punches.morningIn && punches.afternoonOut && punches.afternoonIn && punches.nightOut) {
    status = 'present';
  } else if (punches.morningIn && punches.afternoonOut && !punches.afternoonIn && !punches.nightOut) {
    status = 'halfday';
  } else if (punches.morningIn) {
    status = 'incomplete';
  }

  return { hoursWorked: Number(hours.toFixed(2)), status };
};

export const punch = (staffId, slot) => {
  const dateStr = getCurrentDateStr();
  const allAtt = getAttendance();
  
  let record = allAtt.find(a => a.staffId === staffId && a.date === dateStr);
  
  if (!record) {
    record = {
      id: Date.now().toString(),
      staffId,
      date: dateStr,
      punches: {
        morningIn: null,
        afternoonOut: null,
        afternoonIn: null,
        nightOut: null
      },
      hoursWorked: 0,
      status: 'absent'
    };
    allAtt.push(record);
  }

  const now = new Date().toISOString();
  
  if (slot === 1) record.punches.morningIn = now;
  if (slot === 2) record.punches.afternoonOut = now;
  if (slot === 3) record.punches.afternoonIn = now;
  if (slot === 4) record.punches.nightOut = now;

  const { hoursWorked, status } = calculateStatusAndHours(record.punches);
  record.hoursWorked = hoursWorked;
  record.status = status;

  setAttendance(allAtt);
  return record;
};
