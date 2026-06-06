import Link from "next/link";
import { Heart, GitCompare, MapPin, Star, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { College } from "@/types/college";

interface Props {
  college: College;
  isSaved?: boolean;
  isComparing?: boolean;
  onSaveToggle?: (id: number) => void;
  onCompareToggle?: (id: number) => void;
}

export default function CollegeCard({
  college,
  isSaved = false,
  isComparing = false,
  onSaveToggle = () => {},
  onCompareToggle = () => {},
}: Props) {
  return (
    <Card className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm transition hover:shadow-md hover:-translate-y-0.5">
      {/* ── Image ── */}
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img
          src={college.image}
          alt={college.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {/* Rank chip – top-left */}
        <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-700 shadow-sm backdrop-blur-sm">
          <Trophy className="h-3.5 w-3.5 text-amber-500" />
          #{college.ranking}
        </span>

        {/* Save button – top-right */}
        <button
          onClick={(e) => {
            e.preventDefault();
            onSaveToggle(college.id);
          }}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition active:scale-95 cursor-pointer ${
            isSaved
              ? "bg-rose-500 text-white"
              : "bg-white/95 text-slate-500 hover:text-rose-500 backdrop-blur-sm"
          }`}
          aria-label={isSaved ? "Remove from saved" : "Save college"}
        >
          <Heart className={`h-4 w-4 ${isSaved ? "fill-white" : ""}`} />
        </button>
      </div>

      {/* ── Body ── */}
      <CardContent className="flex flex-1 flex-col gap-3 p-4">
        {/* Title + location */}
        <div>
          <h2 className="text-[15px] font-bold text-slate-800 leading-snug line-clamp-1">
            {college.name}
          </h2>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 font-medium">
            <MapPin className="h-3 w-3 shrink-0 text-slate-400" />
            {college.location}
          </p>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="flex items-center gap-1 bg-amber-50 text-amber-700 border-amber-200 text-[11px] font-semibold"
          >
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {college.rating}
          </Badge>
          <Badge
            variant="outline"
            className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[11px] font-semibold"
          >
            {college.placementRate} placed
          </Badge>
        </div>

        {/* Fees */}
        <p className="text-sm font-semibold text-slate-700">
          ₹{(college.fees / 100000).toFixed(1)}L
          <span className="ml-1 text-xs font-normal text-slate-400">/ year</span>
        </p>

        {/* Branch pills */}
        <div className="flex flex-wrap gap-1.5">
          {college.branches.slice(0, 4).map((branch) => (
            <span
              key={branch}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {branch}
            </span>
          ))}
        </div>

        {/* ── Footer row ── */}
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
          {/* Compare toggle */}
          <label className="flex cursor-pointer items-center gap-1.5 select-none">
            <input
              type="checkbox"
              checked={isComparing}
              onChange={() => onCompareToggle(college.id)}
              className="h-4 w-4 rounded accent-indigo-600 cursor-pointer"
            />
            <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
              <GitCompare className="h-3.5 w-3.5" />
              Compare
            </span>
          </label>

          {/* View details */}
          <Link
            href={`/college/${college.id}`}
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
          >
            View Details →
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}