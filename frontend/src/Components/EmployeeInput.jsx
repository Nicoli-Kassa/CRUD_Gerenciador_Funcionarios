import { useState } from "react";

export default function EmployeeInput({ employees, setEmployees }) {
  const [employee, setEmployee] = useState(""); // Corrigido para string
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("active");

  // Função para adicionar um novo funcionário
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!employee.trim() || !position.trim() || !status.trim()) return; // Corrigido para chamar trim()

    fetch("http://localhost:3000/employees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ employee, position, status }),
    })
      .then((response) => response.json())
      .then((newEmployee) => {
        setEmployees([...employees, newEmployee]);
        setEmployee("");
        setPosition("");
        setStatus("active");
      });
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="flex gap-5 mb-10">
        <input
          type="text"
          placeholder="Nome"
          value={employee}
          onChange={(e) => setEmployee(e.target.value)}
          className="bg-[#fff] rounded-md w-[30%] h-8 pl-2"
        />

        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="bg-[#fff] rounded-md w-[30%] h-8 pl-2"
        />

        <select
          name="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="bg-[#fff] rounded-md w-[30%] h-8 pl-2"
        >
          <option value="Active">Active</option>
          <option value="Deactivate">Deactivate</option>
        </select>

        <button
          type="submit"
          className="h-8 w-[30px] bg-[#709E0D] border-[#537900] border-3 text-white pt-[2px] rounded-md hover:bg-[#537900] transition duration-200"
        >
          <span class="material-symbols-outlined">add</span>
        </button>
      </form>
    </>
  );
}
