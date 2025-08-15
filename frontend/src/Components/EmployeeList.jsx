import Employee from "./Employee";

export default function EmployeeInput({ employees = [], deleteEmployee }) {
  return (
    <ul className="flex w-[50%] pb-2 items-center justify-center ">
      {employees.map((employee) => (
        <Employee
          key={employee.id}
          employee={employee}
          deleteEmployee={deleteEmployee}
        />
      ))}
    </ul>
  );
}
