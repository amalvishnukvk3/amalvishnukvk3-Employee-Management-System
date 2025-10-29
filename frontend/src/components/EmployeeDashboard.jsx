// @ts-nocheck
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import EmployeeModal from "./EmployeeModal";
import ConfirmModal from "./ConfirmModal";

export default function EmployeeDashboard() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [employeeToEdit, setEmployeeToEdit] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const fetchEmployees = async (query = "") => {
    try {
      setLoading(true);
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/employees${query ? `?search=${query}` : ""}`
      );
      const data = await response.json();
      if (response.ok) {
        setEmployees(data);
      } else {
        toast.error(`${data.message || "Failed to load employees"}`);
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
      toast.error("Server error while fetching employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => fetchEmployees(search), 400);
    return () => clearTimeout(delay);
  }, [search]);

  const handleDeleteClick = (employee) => {
    setEmployeeToDelete(employee);
    setConfirmOpen(true);
  };

  const handleDelete = async () => {
    if (!employeeToDelete) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/employees/${employeeToDelete._id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (response.ok) {
        toast.success("Employee deleted successfully!");
        fetchEmployees();
      } else {
        toast.error(`${data.message || "Failed to delete employee"}`);
      }
    } catch (error) {
      console.error("Error deleting employee:", error);
      toast.error("Server error while deleting employee");
    } finally {
      setEmployeeToDelete(null);
    }
  };

  const handleEdit = (employee) => {
    setEmployeeToEdit(employee);
    setIsModalOpen(true);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search by name, department, or position..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={() => {
            setEmployeeToEdit(null);
            setIsModalOpen(true);
          }}
          className="bg-blue-400 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-500 cursor-pointer"
        >
          Add Employee
        </button>
      </div>

      <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200">
        {loading ? (
          <p className="text-center p-4 text-gray-500 italic">Loading...</p>
        ) : employees.length > 0 ? (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-blue-500 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Position</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Department</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Salary</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Date of Joining</th>
                <th className="px-6 py-3 text-center text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {employees.map((emp) => (
                <tr key={emp._id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{emp.name}</td>
                  <td className="px-6 py-3">{emp.email}</td>
                  <td className="px-6 py-3">{emp.position}</td>
                  <td className="px-6 py-3">{emp.department}</td>
                  <td className="px-6 py-3">${emp.salary.toLocaleString()}</td>
                  <td className="px-6 py-3">
                    {new Date(emp.dateOfJoining).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-3 flex justify-center space-x-2">
                    <button
                      onClick={() => handleEdit(emp)}
                      className="bg-gray-400 text-white px-3 py-1 rounded-md hover:bg-gray-500 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteClick(emp)}
                      className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-center text-gray-500 py-4 italic">No employees found.</p>
        )}
      </div>

      <EmployeeModal
        isOpen={isModalOpen}
        setIsOpen={setIsModalOpen}
        employeeToEdit={employeeToEdit}
        refreshList={fetchEmployees}
      />
      <ConfirmModal
        isOpen={confirmOpen}
        setIsOpen={setConfirmOpen}
        onConfirm={handleDelete}
        message={`Are you sure you want to delete ${employeeToDelete?.name}?`}
      />

    </div>
  );
}
