// pages/EmployeeListPage.tsx
import EmployeeTable from "../components/EmployeeTable";
import type { Employee } from "../types/Employee";

interface Props {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
}

export default function EmployeeListPage({ employees, setEmployees }: Props) {
  const deleteEmployee = (id: number) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  return (
    <EmployeeTable employees={employees} onDelete={deleteEmployee} />
  );
}
