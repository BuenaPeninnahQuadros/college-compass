"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative group">
      <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 transition group-focus-within:text-indigo-500" />

      <input
        type="search"
        placeholder="Search by college name or city…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full
          rounded-xl
          border border-slate-200
          bg-white
          py-3 pl-12 pr-12
          text-sm text-slate-800
          placeholder:text-slate-400
          shadow-sm
          outline-none
          ring-0
          transition
          focus:border-indigo-400
          focus:ring-2
          focus:ring-indigo-200
          focus:shadow-md
        "
      />

      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}