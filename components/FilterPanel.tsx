"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface FilterPanelProps {
  selectedLocation: string;
  setSelectedLocation: (val: string) => void;
  selectedBranch: string;
  setSelectedBranch: (val: string) => void;
  maxRanking: number;
  setMaxRanking: (val: number) => void;
  minRating: number;
  setMinRating: (val: number) => void;
  availableLocations: string[];
  availableBranches: string[];
  onClearFilters: () => void;
}

const RATING_OPTIONS = [
  { label: "Any", value: 0 },
  { label: "4.5+", value: 4.5 },
  { label: "4.7+", value: 4.7 },
  { label: "4.8+", value: 4.8 },
];

const isActive = (
  selectedLocation: string,
  selectedBranch: string,
  maxRanking: number,
  minRating: number
) =>
  selectedLocation !== "All" ||
  selectedBranch !== "All" ||
  maxRanking !== 50 ||
  minRating !== 0;

export default function FilterPanel({
  selectedLocation,
  setSelectedLocation,
  selectedBranch,
  setSelectedBranch,
  maxRanking,
  setMaxRanking,
  minRating,
  setMinRating,
  availableLocations,
  availableBranches,
  onClearFilters,
}: FilterPanelProps) {
  const filtersActive = isActive(selectedLocation, selectedBranch, maxRanking, minRating);

  return (
    <Card className="bg-white border border-slate-200 shadow-sm h-fit">
      {/* Header */}
      <CardHeader className="flex flex-row items-center gap-2 pb-4 border-b border-slate-100">
        <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
        <CardTitle className="text-base font-semibold text-slate-800 flex-1">Filters</CardTitle>
        {filtersActive && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="h-7 px-2 text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 gap-1 cursor-pointer"
          >
            <X className="h-3 w-3" />
            Reset
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-6 pt-5">
        {/* ── Location ── */}
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Location</p>
          <div className="flex flex-col gap-1">
            <button
              onClick={() => setSelectedLocation("All")}
              className={`w-full text-left rounded-lg px-3 py-1.5 text-sm font-medium transition cursor-pointer ${
                selectedLocation === "All"
                  ? "bg-indigo-50 text-indigo-700 font-semibold"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              All Locations
            </button>
            {availableLocations.map((loc) => (
              <button
                key={loc}
                onClick={() => setSelectedLocation(loc)}
                className={`w-full text-left rounded-lg px-3 py-1.5 text-sm font-medium transition cursor-pointer ${
                  selectedLocation === loc
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>

        {/* ── Branch ── */}
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Branch</p>
          <select
            id="branch-filter"
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 cursor-pointer"
          >
            <option value="All">All Branches</option>
            {availableBranches.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </div>

        {/* ── NIRF Rank ── */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Max NIRF Rank</p>
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">
              {maxRanking === 50 ? "All" : `≤ #${maxRanking}`}
            </span>
          </div>
          <input
            id="ranking-filter"
            type="range"
            min="1"
            max="50"
            value={maxRanking}
            onChange={(e) => setMaxRanking(Number(e.target.value))}
            className="w-full h-1.5 rounded-full bg-slate-100 accent-indigo-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-medium">
            <span>#1</span>
            <span>#50</span>
          </div>
        </div>

        {/* ── Rating ── */}
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Min Rating</p>
          <div className="grid grid-cols-4 gap-1">
            {RATING_OPTIONS.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setMinRating(value)}
                className={`rounded-lg py-1.5 text-xs font-semibold transition cursor-pointer ${
                  minRating === value
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}