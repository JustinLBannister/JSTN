"use client";

import { useState } from "react";
import "./toggle-group.scss";

type Option = { value: string; label: string };

type ToggleGroupProps = {
  label: string;
  options: Option[];
  /** Controlled value. Leave out to let the group keep its own state. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
};

// Single-choice group of aria-pressed buttons (Brand-Grid sort, package picker).
export default function ToggleGroup({ label, options, value, defaultValue, onChange }: ToggleGroupProps) {
  const [own, setOwn] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? own;

  return (
    <div className="jstn-toggle-group" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="jstn-toggle-group__option"
          aria-pressed={current === option.value}
          onClick={() => {
            setOwn(option.value);
            onChange?.(option.value);
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
