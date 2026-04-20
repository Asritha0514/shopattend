const EMPLOYEES_KEY = 'shopattend-employees';
const ATTENDANCE_KEY = 'shopattend-attendance';
const SESSION_KEY = 'shopattend-session';

export const getEmployees = () => JSON.parse(localStorage.getItem(EMPLOYEES_KEY) || '[]');
export const setEmployees = (data) => localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(data));

export const getAttendance = () => JSON.parse(localStorage.getItem(ATTENDANCE_KEY) || '[]');
export const setAttendance = (data) => localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(data));

export const getSession = () => JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
export const setSession = (data) => localStorage.setItem(SESSION_KEY, JSON.stringify(data));
export const clearSession = () => localStorage.removeItem(SESSION_KEY);
