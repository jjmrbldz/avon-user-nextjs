import clsx from "clsx";
import { InputHTMLAttributes } from "react";

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

export default function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <label className="flex items-center gap-1">
      <input
        type="checkbox"
        className={clsx(
          "w-4 h-4 border-gray-300 rounded focus:ring-2 focus:ring-blue-500",
          className,
          props.disabled && "cursor-not-allowed bg-gray-100 text-gray-500"
        )}
        {...props}
      />
      {label && <span className="text-gray-700 text-xs">{label}</span>}
    </label>
  );
}
