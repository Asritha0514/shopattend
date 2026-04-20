import { getEmployees, setEmployees } from '../utils/storage';

const seedData = [
  { name: 'Suresh', role: 'Senior', monthlySalary: 15000, phone: '9000000001' },
  { name: 'Ramesh', role: 'Senior', monthlySalary: 15000, phone: '9000000002' },
  { name: 'Satyam', role: 'Senior', monthlySalary: 15000, phone: '9000000003' },
  { name: 'Santosh', role: 'Senior', monthlySalary: 15000, phone: '9000000004' },
  { name: 'Chandu', role: 'Junior', monthlySalary: 10000, phone: '9000000005' },
  { name: 'Hari', role: 'Accountant', monthlySalary: 15000, phone: '9000000006' },
  { name: 'Bhargavi', role: 'Helper', monthlySalary: 8000, phone: '9000000007' },
  { name: 'Siri', role: 'Helper', monthlySalary: 8000, phone: '9000000008' }
];

export const initSeedData = () => {
  const current = getEmployees();
  if (current.length === 0) {
    const formatted = seedData.map((emp, index) => ({
      id: `emp-${index + 1}`,
      name: emp.name,
      role: emp.role,
      phone: emp.phone,
      monthlySalary: emp.monthlySalary,
      joinedOn: '2023-01-01',
      active: true,
      username: emp.name.toLowerCase(),
      password: emp.phone
    }));
    setEmployees(formatted);
  }
};
