import React, { useId } from 'react';

const FormInput = ({ label, icon: Icon, error, id, ...props }) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div>
      {label && <label htmlFor={inputId} className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>}
      <div className="relative group">
        {Icon && <Icon className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />}
        <input 
          {...props}
          id={inputId}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : props['aria-describedby']}
          className={`w-full ${Icon ? 'pl-10' : 'px-4'} pr-4 py-3 bg-gray-50 border ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-blue-500 focus:ring-blue-100'} rounded-xl focus:ring-2 outline-none transition-all`}
        />
      </div>
      {error && <p id={errorId} role="alert" className="mt-2 text-sm font-medium text-red-600">{error}</p>}
    </div>
  );
};

export default FormInput;
