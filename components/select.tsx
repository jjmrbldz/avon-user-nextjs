'use client';

import { ChevronDownIcon } from '@heroicons/react/24/outline';
import React, { useState } from 'react';

export interface SelectProps {
  name: string;
  options: { label: string; value: string }[];
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  placeholder?: string;
  disabled?: boolean;
}

export default function Select({ options, value, onChange, name, placeholder = 'Select an option', disabled = false }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = React.useRef<HTMLSelectElement | null>(null);

  const handleChange = (option: SelectProps['options'][number]) => {
    if (selectRef.current) {
      selectRef.current.value = option.value;
      const event = new Event("change", { bubbles: true }) as unknown as React.ChangeEvent<HTMLSelectElement>;
      Object.defineProperty(event, "target", { writable: false, value: selectRef.current });
      onChange(event);
    }
    setIsOpen(false);
  };

  return (
    <div className="relative w-full">
      <select ref={selectRef} name={name} style={{ display: "none" }} disabled={disabled}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <button
        type="button"
        className={`w-full flex justify-between items-center px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none ${
          disabled ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-white border-gray-300'
        }`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
      >
        <span>{value ? options.find((o) => o.value == value)?.label : placeholder}</span>
        <ChevronDownIcon className="w-4 h-4" />
      </button>
      {isOpen && !disabled && (
        <ul className="absolute left-0 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-md z-10 max-h-[200px] overflow-y-auto">
          {options.map((option) => (
            <li
              key={option.value}
              className="px-4 py-2 cursor-pointer hover:bg-gray-100"
              onClick={() => handleChange(option)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
