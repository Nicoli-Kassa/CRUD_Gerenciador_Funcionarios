import EmployeeInput from "../Components/EmployeeInput";
import EmployeeList from "../Components/EmployeeList";
import { useState } from "react";

export default function Principal() {
  const [employees, setEmployees] = useState([]); // Inicialize como array

  // Função para excluir um funcionário
  const deleteEmployee = (id) => {
    // Recebe o id do funcionário a ser excluído
    fetch(`http://localhost:3000/employees/${id}`, {
      method: "DELETE",
    }).then(() =>
      setEmployees(employees.filter((employee) => employee.id !== id))
    );
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center mt-15">
        <h1 className="font-bold text-4xl mb-10">CRUD</h1>
        <EmployeeInput employees={employees} setEmployees={setEmployees} />

        <div className="flex w-[50%] pb-2 px-2 items-center justify-center gap-28 mb-5 border-b-3 border-[#DFFF9A]">
          <span className="font-bold text-[20px] text-[#263700] w-full">EMPLOYEE</span>
          <span className="font-bold text-[20px] text-[#263700] w-full">POSITION</span>
          <span className="font-bold text-[20px] text-[#263700] w-full">STATUS</span>
          <div className="w-[6%]"></div>
        </div>
        <EmployeeList employees={employees} deleteEmployee={deleteEmployee} />
      </div>
    </>
  );
}
