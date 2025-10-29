// @ts-nocheck
import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import EmployeeDashboard from "../components/EmployeeDashboard";

function HomePage() {
  return (
    <div className="container mx-auto px-10 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Employee Management System
        </h1>
      </div>
      <div>
        <EmployeeDashboard />
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default HomePage;
