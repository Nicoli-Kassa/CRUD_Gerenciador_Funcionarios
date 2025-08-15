export default function EmployeeInput({ employee, deleteEmployee }) {
  return (
    <li className="flex w-full items-center justify-between gap-4 px-4 pb-2 border-b-3 border-[#DFFF9A]">
      <span className="w-full">{employee.employee}</span>
      <span className="w-full">{employee.position}</span>
      <span className="w-full">{employee.status}</span>

      <button
        onClick={() => deleteEmployee(employee.id)}
        className="bg-[#811A0F] rounded-md w-[6%] h-8 flex items-center justify-center text-white hover:bg-[#A52A1F] transition duration-300"
      >
        <span className="material-symbols-outlined">delete_forever</span>
      </button>
    </li>
  );
}