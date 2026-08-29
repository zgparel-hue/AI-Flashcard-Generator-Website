interface InputFieldProps {

    label?: string;

    type: string;
    placeholder?: string;

    value: string;
    onChange: (value: string) => void;

    error?: string;

    disabled?: boolean;
    required?: boolean;

    className?: string;

}

export default function InputField({

    label,

    type,
    placeholder,

    value,
    onChange,

    error,

    disabled = false,
    required = false,

    className = ""

}: InputFieldProps) {

    return (

        <div className={`w-full ${className}`}>

            {
                label && (

                    <label className="mb-2 block text-sm font-semibold text-slate-700">

                        {label}

                        {
                            required && (

                                <span className="ml-1 text-red-500">
                                    *
                                </span>

                            )
                        }

                    </label>

                )
            }

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                disabled={disabled}
                required={required}
                onChange={(e) => onChange(e.target.value)}
                className={`
                    w-full
                    rounded-xl
                    border
                    px-4
                    py-3
                    text-slate-900
                    placeholder:text-slate-400
                    shadow-sm
                    transition

                    ${error
                        ? "border-red-500 focus:ring-red-200 focus:border-red-500"
                        : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200"}

                    focus:ring-4
                    focus:outline-none

                    disabled:bg-slate-100
                    disabled:cursor-not-allowed
                    disabled:opacity-70
                `}
            />

            {
                error && (

                    <p className="mt-2 text-sm text-red-600">

                        {error}

                    </p>

                )
            }

        </div>

    );

}