import React from "react";
import { IoCloseOutline } from "react-icons/io5";

const Popup = ({ orderPopup, setOrderPopup }) => {
  if (!orderPopup) return null;

  return (
    <div className="fixed top-0 left-0 h-screen w-screen bg-black/50 z-50 backdrop-blur-sm flex items-center justify-center">
      <div
        className="bg-white dark:bg-gray-900 rounded-md shadow-md p-4 w-[300px] duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Order Now
          </h2>
          <IoCloseOutline
            className="text-2xl cursor-pointer text-gray-600 dark:text-gray-200"
            onClick={() => setOrderPopup(false)}
          />
        </div>

        {/* Form Section */}
        <div className="mt-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            autoComplete="off"
            className="w-full rounded-full border border-gray-300 dark:border-gray-600 dark:bg-gray-800 px-3 py-2 mb-3 text-sm text-gray-800 dark:text-white"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            autoComplete="off"
            className="w-full rounded-full border border-gray-300 dark:border-gray-600 dark:bg-gray-800 px-3 py-2 mb-3 text-sm text-gray-800 dark:text-white"
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            autoComplete="off"
            className="w-full rounded-full border border-gray-300 dark:border-gray-600 dark:bg-gray-800 px-3 py-2 mb-4 text-sm text-gray-800 dark:text-white"
          />
          <div className="flex justify-center">
            <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-6 rounded-full text-sm">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popup;
