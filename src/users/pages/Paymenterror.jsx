import React from "react";
import { XCircleIcon } from "@heroicons/react/24/solid";

function PaymentError() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-80">

        {/* Error Icon */}
        <div className="flex justify-center mb-4">
          <XCircleIcon className="w-20 h-20 text-red-500" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Payment Failed!
        </h1>

        {/* Message */}
        <p className="text-gray-500 mb-6">
          Something went wrong. Please try again.
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg">
            Retry Payment
          </button>

          <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg">
            Go Back
          </button>
        </div>

      </div>

    </div>
  );
}

export default PaymentError;
