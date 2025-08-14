import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const TextField = ({
  label,
  placeholder,
  type = "text",
  startIcon = null,
  name = "",
  register = () => ({}),
  error = null,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="w-full space-y-1">
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {/* Input Container */}
      <div className="relative">
        {/* Start Icon (if provided) */}
        {startIcon && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
            {startIcon}
          </div>
        )}

        {/* Input Field */}
        <input
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-1 ${
            startIcon ? "pl-10" : ""
          } ${
            error
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
          }`}
          placeholder={placeholder}
          type={isPassword ? (showPassword ? "text" : "password") : type}
          name={name}
          {...register}
        />

        {/* Password Toggle (if password field) */}
        {isPassword && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <p className="mt-1 text-sm text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default TextField;