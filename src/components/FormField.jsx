import React from "react";

export default function FormField({ label, id, children }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={id} className="text-base font-semibold text-zinc-700 dark:text-zinc-300">
          {label}
        </label>
      )}
      <div className="w-full">
        {children}
      </div>
    </div>
  );
}
