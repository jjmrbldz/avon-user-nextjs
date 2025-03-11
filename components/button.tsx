import clsx from "clsx";
import { ButtonHTMLAttributes, InputHTMLAttributes } from "react";
import Spinner from "./loading-icon";

interface InputProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    label?: string;
    error?: string;
    className?: string;
    loading?: boolean;
    disabled?: boolean;
  }

export default function Button({className, label, loading, disabled, ...props}: InputProps) {
    return (
        <button
            className={clsx(
                'flex w-full items-center justify-center rounded-md border border-transparent bg-slate-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2',
                className,
                loading || disabled ? 'bg-slate-400 hover:bg-slate-400 cursor-not-allowed' : ''
            )}
            {...props}
            disabled={loading || disabled}
        >
            {loading && <Spinner />}
            {label}
        </button>
    )
}