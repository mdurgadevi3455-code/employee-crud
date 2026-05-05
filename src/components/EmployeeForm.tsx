import React, { useEffect, useState } from "react";
import type { Employee } from "../types/Employee";

interface Props {
  onSave: (emp: Employee) => void;
  selectedEmployee?: Employee;
}

export default function EmployeeForm({ onSave, selectedEmployee }: Props) {
  const [employee, setEmployee] = useState<Employee>({
    id: 0,
    name: "",
    email: "",
    age: 0,
    role: "",
    salary: 0,
  });

  useEffect(() => {
    if (selectedEmployee) {
      setEmployee(selectedEmployee);
    }
  }, [selectedEmployee]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: name === "age" || name === "salary" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(employee);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">
        {selectedEmployee ? "Edit Employee" : "Add Employee"}
      </h2>

      <h3>Name:</h3>
      <input
        name="name"
        placeholder="Enter employee name"
        value={employee.name}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <h3>Email:</h3>
      <input
        name="email"
        placeholder="Enter employee email"
        value={employee.email}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <h3>Age:</h3>
      <input
        type="number"
        name="age"
        placeholder="Enter employee age"
        value={employee.age || ""}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <h3>Role:</h3>
      <input
        name="role"
        placeholder="Enter employee role"
        value={employee.role}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <h3>Salary:</h3>
      <input
        type="number"
        name="salary"
        placeholder="Enter employee salary"
        value={employee.salary || ""}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-3"
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Save
      </button>
    </form>
  );
}
