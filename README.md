# Employee CRUD App

A React-based web application to manage employee records with full Create, Read, Update, and Delete (CRUD) functionality — all powered by **localStorage** (no backend required).

---

## Features

- **Add Employee** — Fill out a form to add a new employee record
- **Edit Employee** — Update existing employee details via the same form
- **Delete Employee** — Remove an employee from the list
- **View Employees** — All employees are displayed in a clean table view

---

## Tech Stack

| Technology | Usage |
|---|---|
| React | Frontend UI |
| localStorage | Data persistence (no backend) |
| React Hooks | State management (`useState`, `useEffect`) |

---

## Project Structure

```
employee-crud/
├── src/
│   ├── components/
│   │   ├── EmployeeForm.jsx      # Add / Edit form
│   │   └── EmployeeTable.jsx     # Table view of all employees
│   ├── App.jsx
│   └── index.js
├── public/
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/mdurgadevi3455-code

# Navigate into the project
cd employee-crud

# Install dependencies
npm install

# Start the development server
npm start
```

The app will run at `http://localhost:3000`

---

## How It Works

- Employee data is stored in **localStorage**, so records persist across page refreshes
- The **table view** lists all saved employees
- Clicking **Edit** loads the employee's details into the form for updating
- Clicking **Delete** removes the employee from the list and localStorage

---

## License

This project is open source and available under the MIT License.