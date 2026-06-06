"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { GitCompare, SlidersHorizontal } from "lucide-react";

import SearchBar from "@/components/SearchBar";
import FilterPanel from "@/components/FilterPanel";
import CollegeCard from "@/components/CollegeCard";
import CollegeCardSkeleton from "@/components/CollegeCardSkeleton";
import EmptyState from "@/components/EmptyState";

import { colleges } from "@/data/colleges";
import {
  getSavedColleges,
  saveColleges,
  getCompareColleges,
  saveCompareColleges,
} from "@/utils/storage";

const SORT_OPTIONS = [
  { label: "Rank (best first)", value: "ranking" },
  { label: "Rating (highest)", value: "rating" },
  { label: "Fees (lowest)", value: "fees-asc" },
  { label: "Fees (highest)", value: "fees-desc" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [maxRanking, setMaxRanking] = useState(50);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("ranking");
  const [showFilters, setShowFilters] = useState(false); // mobile toggle

  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setSavedIds(getSavedColleges());
    setCompareIds(getCompareColleges());
  }, []);

  const availableLocations = useMemo(
    () => Array.from(new Set(colleges.map((c) => c.location))).sort(),
    []
  );
  const availableBranches = useMemo(
    () => Array.from(new Set(colleges.flatMap((c) => c.branches))).sort(),
    []
  );

  const filteredColleges = useMemo(() => {
    const list = colleges.filter((college) => {
      const q = search.toLowerCase();
      const matchesSearch =
        college.name.toLowerCase().includes(q) ||
        college.location.toLowerCase().includes(q);
      const matchesLocation =
        selectedLocation === "All" || college.location === selectedLocation;
      const matchesBranch =
        selectedBranch === "All" || college.branches.includes(selectedBranch);
      const matchesRanking = college.ranking <= maxRanking;
      const matchesRating = college.rating >= minRating;
      return matchesSearch && matchesLocation && matchesBranch && matchesRanking && matchesRating;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "ranking") return a.ranking - b.ranking;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "fees-asc") return a.fees - b.fees;
      if (sortBy === "fees-desc") return b.fees - a.fees;
      return 0;
    });
  }, [search, selectedLocation, selectedBranch, maxRanking, minRating, sortBy]);

  const handleSaveToggle = (id: number) => {
    const updated = savedIds.includes(id)
      ? savedIds.filter((s) => s !== id)
      : [...savedIds, id];
    setSavedIds(updated);
    saveColleges(updated);
  };

  const handleCompareToggle = (id: number) => {
    const updated = compareIds.includes(id)
      ? compareIds.filter((c) => c !== id)
      : [...compareIds, id];
    setCompareIds(updated);
    saveCompareColleges(updated);
  };

  const handleClearFilters = () => {
    setSelectedLocation("All");
    setSelectedBranch("All");
    setMaxRanking(50);
    setMinRating(0);
    setSearch("");
  };

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      {/* ── Hero Banner ── */}
      <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Find Your Perfect College
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-indigo-200 sm:text-base">
            Filter top engineering institutes by rank, rating, branch, location and fees—all in one place.
          </p>

          {/* Search bar inside banner */}
          <div className="mx-auto mt-8 max-w-2xl">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        {/* ── Result count + Sort + Mobile Filter toggle ── */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-slate-600">
            {isMounted ? (
              <>
                <span className="font-bold text-slate-900">{filteredColleges.length}</span>
                {" "}college{filteredColleges.length !== 1 ? "s" : ""} found
              </>
            ) : (
              "Loading…"
            )}
          </p>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 cursor-pointer"
            >
              {SORT_OPTIONS.map(({ label, value }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>

            {/* Mobile: toggle filter panel */}
            <button
              onClick={() => setShowFilters((v) => !v)}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 lg:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
              Filters
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* ── Filter Panel ── */}
          <aside className={`${showFilters ? "block" : "hidden"} lg:block`}>
            <FilterPanel
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              selectedBranch={selectedBranch}
              setSelectedBranch={setSelectedBranch}
              maxRanking={maxRanking}
              setMaxRanking={setMaxRanking}
              minRating={minRating}
              setMinRating={setMinRating}
              availableLocations={availableLocations}
              availableBranches={availableBranches}
              onClearFilters={handleClearFilters}
            />
          </aside>

          {/* ── College Grid ── */}
          <section>
            {!isMounted ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <CollegeCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredColleges.length === 0 ? (
              <EmptyState
                title="No colleges match your filters"
                description="Try adjusting your search, broadening the NIRF rank range, or choosing a different location."
                actionText="Reset All Filters"
                onAction={handleClearFilters}
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredColleges.map((college) => (
                  <CollegeCard
                    key={college.id}
                    college={college}
                    isSaved={savedIds.includes(college.id)}
                    isComparing={compareIds.includes(college.id)}
                    onSaveToggle={handleSaveToggle}
                    onCompareToggle={handleCompareToggle}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* ── Floating Compare Bar ── */}
      {isMounted && compareIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 z-50 flex w-[92%] max-w-md -translate-x-1/2 items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xl">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
              <GitCompare className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-slate-800">
                {compareIds.length} selected
              </p>
              <p className="text-[11px] text-slate-400">Max 4 colleges</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => { setCompareIds([]); saveCompareColleges([]); }}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer transition"
            >
              Clear
            </button>
            <Link
              href="/compare"
              className="rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 transition shadow-sm"
            >
              Compare →
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}