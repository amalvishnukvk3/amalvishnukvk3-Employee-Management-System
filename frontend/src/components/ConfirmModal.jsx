// @ts-nocheck
import React from "react";

export default function ConfirmModal({ isOpen, setIsOpen, onConfirm, message }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-lg p-6 relative border border-gray-300">
                <h2 className="text-xl font-semibold mb-4">Confirmation</h2>
                <p className="mb-6">{message || "Are you sure you want to proceed?"}</p>
                <div className="flex justify-end space-x-4">
                    <button
                        onClick={() => setIsOpen(false)}
                        className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-100 cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            onConfirm();
                            setIsOpen(false);
                        }}
                        className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
}
