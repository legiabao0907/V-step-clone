import { type LucideIcon } from 'lucide-react';
import React from 'react';

interface CustomInputProps {
  icon?: LucideIcon;
  placeholder: string;
  type?: React.HTMLInputTypeAttribute;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const CustomInput = ({ icon: Icon, placeholder, type = 'text', name, value, onChange, error }: CustomInputProps) => {
  return (
    <div className={`bg-[#fafafa] border rounded-xl px-4 py-3 mb-4 transition-all ${
      error ? 'border-red-500' : 'border-gray-100 focus-within:border-orange-400 focus-within:ring-1 focus-within:ring-orange-400'
    }`}>
      <div className="flex items-center">
        {Icon && <Icon className={`w-5 h-5 mr-3 shrink-0 ${error ? 'text-red-500' : 'text-gray-600'}`} />}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="bg-transparent outline-none w-full text-gray-700 placeholder-gray-400 text-sm"
        />
      </div>

      {error && (
        <div className="mt-2">
          <div className="h-[1px] w-full bg-red-500 mb-1"></div>
          <p className="text-red-500 text-xs">{error}</p>
        </div>
      )}
    </div>
  );
};

export default CustomInput;
