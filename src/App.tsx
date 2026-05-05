import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import EmployeeListPage from "./pages/EmployeeListPage";
import EmployeeFormPage from "./pages/EmployeeFormPage";
import type { Employee } from "./types/Employee";

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  return (
    <BrowserRouter>
      <div className="max-w-4xl mx-auto mt-10">
        <Routes>
          <Route
            path="/"
            element={
              <EmployeeListPage
                employees={employees}
                setEmployees={setEmployees}
              />
            }
          />
          <Route
            path="/add"
            element={
              <EmployeeFormPage
                employees={employees}
                setEmployees={setEmployees}
              />
            }
          />
          <Route
            path="/edit/:id"
            element={
              <EmployeeFormPage
                employees={employees}
                setEmployees={setEmployees}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
