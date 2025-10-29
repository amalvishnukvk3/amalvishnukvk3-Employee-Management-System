// @ts-nocheck
import React, { useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";

export default function EmployeeModal({ isOpen, setIsOpen, employeeToEdit, refreshList }) {
    const isEditMode = !!employeeToEdit;

    const initialValues = {
        name: employeeToEdit?.name || "",
        email: employeeToEdit?.email || "",
        position: employeeToEdit?.position || "",
        department: employeeToEdit?.department || "",
        salary: employeeToEdit?.salary || "",
        dateOfJoining: employeeToEdit
            ? new Date(employeeToEdit.dateOfJoining).toISOString().split("T")[0]
            : new Date().toISOString().split("T")[0],
    };

    const validationSchema = Yup.object({
        name: Yup.string().required("Name is required"),
        email: Yup.string().email("Invalid email format").required("Email is required"),
        position: Yup.string().required("Position is required"),
        department: Yup.string().required("Department is required"),
        salary: Yup.number().typeError("Salary must be a number").required("Salary is required"),
    });

    const handleSubmit = async (values, { resetForm }) => {
        try {
            const url = isEditMode
                ? `${import.meta.env.VITE_API_URL}/api/employees/${employeeToEdit._id}`
                : `${import.meta.env.VITE_API_URL}/api/employees`;

            const method = isEditMode ? "PUT" : "POST";

            const response = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            });

            const data = await response.json();

            if (response.ok) {
                toast.success(isEditMode ? "Employee updated successfully!" : "Employee added successfully!");
                resetForm();
                setIsOpen(false);
                refreshList();
            } else {
                toast.error(`${data.message || "Something went wrong"}`);
            }
        } catch (error) {
            console.error("Error:", error);
            toast.error("Server error. Please try again later.");
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6 relative border border-gray-400 max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-semibold mb-4 text-center">
                    {isEditMode ? "Edit Employee" : "Add Employee"}
                </h2>

                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl cursor-pointer"
                >
                    &times;
                </button>

                <Formik
                    enableReinitialize
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    <Form className="space-y-4">
                        <div>
                            <label className="block font-medium">Name</label>
                            <Field name="name" type="text" className="w-full p-2 border border-gray-300 rounded-md" />
                            <ErrorMessage name="name" component="div" className="text-red-500 text-sm" />
                        </div>

                        <div>
                            <label className="block font-medium">Email</label>
                            <Field name="email" type="email" className="w-full p-2 border border-gray-300 rounded-md" />
                            <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                        </div>

                        <div>
                            <label className="block font-medium">Position</label>
                            <Field name="position" type="text" className="w-full p-2 border border-gray-300 rounded-md" />
                            <ErrorMessage name="position" component="div" className="text-red-500 text-sm" />
                        </div>

                        <div>
                            <label className="block font-medium">Department</label>
                            <Field name="department" type="text" className="w-full p-2 border border-gray-300 rounded-md" />
                            <ErrorMessage name="department" component="div" className="text-red-500 text-sm" />
                        </div>

                        <div>
                            <label className="block font-medium">Salary</label>
                            <Field name="salary" type="number" className="w-full p-2 border border-gray-300 rounded-md" />
                            <ErrorMessage name="salary" component="div" className="text-red-500 text-sm" />
                        </div>

                        <div>
                            <label className="block font-medium">Date of Joining</label>
                            <Field name="dateOfJoining" type="date" className="w-full p-2 border border-gray-300 rounded-md" />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 cursor-pointer"
                        >
                            {isEditMode ? "Update Employee" : "Save Employee"}
                        </button>
                    </Form>
                </Formik>
            </div>
        </div>
    );
}
