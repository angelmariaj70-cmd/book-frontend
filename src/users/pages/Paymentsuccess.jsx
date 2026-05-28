import React from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

function Paymentsuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-80">

        {/* Icon */}
        <div className="flex justify-center mb-4">
          <CheckCircleIcon className="w-20 h-20 text-green-500" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Payment Success!
        </h1>

        {/* Message */}
        <p className="text-gray-500 mb-6">
          Your payment has been completed successfully.
        </p>

        {/* Button */}
        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg">
          Continue
        </button>

      </div>

    </div>
  );
}

export default Paymentsuccess;