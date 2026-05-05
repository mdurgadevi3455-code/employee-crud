import { useNavigate } from "react-router-dom";
import type { Employee } from "../types/Employee";

interface Props {
  employees: Employee[];
  onDelete: (id: number) => void;
}

export default function EmployeeTable({ employees, onDelete }: Props) {
  const navigate = useNavigate();

  return (
    <>
      <button
        onClick={() => navigate("/add")}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Add Employee
      </button>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Age</th>
            <th className="border p-2">Role</th>
            <th className="border p-2">Salary</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td className="border p-2">{emp.name}</td>
              <td className="border p-2">{emp.email}</td>
              <td className="border p-2">{emp.age}</td>
              <td className="border p-2">{emp.role}</td>
              <td className="border p-2">₹{emp.salary}</td>
              <td className="border p-2">
                <button
                  onClick={() => navigate(`/edit/${emp.id}`)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(emp.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
