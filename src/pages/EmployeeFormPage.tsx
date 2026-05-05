import { useNavigate, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import type { Employee } from "../types/Employee";

interface Props {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
}

export default function EmployeeFormPage({ employees, setEmployees }: Props) {
  const navigate = useNavigate();
  const { id } = useParams();

  const selectedEmployee = employees.find(
    emp => emp.id === Number(id)
  );

  const saveEmployee = (emp: Employee) => {
    if (emp.id) {
      // EDIT
      setEmployees(prev =>
        prev.map(e => (e.id === emp.id ? emp : e))
      );
    } else {
      // ADD
      setEmployees(prev => [
        ...prev,
        { ...emp, id: Date.now() }
      ]);
    }
    navigate("/");
  };

  return (
    <EmployeeForm
      onSave={saveEmployee}
      selectedEmployee={selectedEmployee}
    />
  );
}
