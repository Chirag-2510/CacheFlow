import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input(props: InputProps) {
  return (
    <input
      {...props}
      className="
        w-full
        rounded-lg
        border
        border-slate-700
        bg-slate-950
        px-3
        py-2
        outline-none
        focus:border-blue-500
      "
    />
  );
}