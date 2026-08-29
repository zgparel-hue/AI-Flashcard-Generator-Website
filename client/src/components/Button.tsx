import type { ReactNode } from "react";

interface ButtonProps {

    children: ReactNode;

    onClick?: () => void;

    type?: "button" | "submit" | "reset";

    variant?: "primary" | "secondary" | "danger" | "success";

    disabled?: boolean;

    loading?: boolean;

    fullWidth?: boolean;

    className?: string;

}

export default function Button({

    children,

    onClick,

    type = "button",

    variant = "primary",

    disabled = false,

    loading = false,

    fullWidth = false,

    className = ""

}: ButtonProps) {

    const variants = {

        primary:
            "bg-indigo-600 text-white hover:bg-indigo-700",

        secondary:
            "bg-slate-200 text-slate-800 hover:bg-slate-300",

        danger:
            "bg-red-600 text-white hover:bg-red-700",

        success:
            "bg-emerald-600 text-white hover:bg-emerald-700"

    };

    return (

        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`
                rounded-xl
                px-5
                py-3
                font-semibold
                shadow-sm
                transition
                hover:shadow-md
                disabled:cursor-not-allowed
                disabled:opacity-50
                ${variants[variant]}
                ${fullWidth ? "w-full" : ""}
                ${className}
            `}
        >

            {
                loading
                    ? "Loading..."
                    : children
            }

        </button>

    );

}