"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, GitCompare } from "lucide-react";

import { colleges } from "@/data/colleges";
import CollegeCard from "@/components/CollegeCard";
import CollegeCardSkeleton from "@/components/CollegeCardSkeleton";
import EmptyState from "@/components/EmptyState";
import {
  getSavedColleges,
  saveColleges,
  getCompareColleges,
  saveCompareColleges,
} from "@/utils/storage";

export default function SavedPage() {
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setSavedIds(getSavedColleges());
    setCompareIds(getCompareColleges());
  }, []);

  const savedColleges = useMemo(
    () => colleges.filter((c) => savedIds.includes(c.id)),
    [savedIds]
  );

  const handleSaveToggle = (id: number) => {
    const updated = savedIds.filter((s) => s !== id); // always unsave from this page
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

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      {/* ── Page header ── */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-indigo-600 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
          <h1 className="mt-2 flex items-center gap-2 text-2xl font-extrabold text-slate-800">
            <Heart className="h-6 w-6 fill-rose-500 text-rose-500" />
            Saved Colleges
          </h1>
          {isMounted && savedColleges.length > 0 && (
            <p className="mt-0.5 text-sm text-slate-500">
              {savedColleges.length} bookmarked college{savedColleges.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>
      </div>

      {/* ── Grid ── */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!isMounted ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <CollegeCardSkeleton key={i} />
            ))}
          </div>
        ) : savedColleges.length === 0 ? (
          <EmptyState
            title="No saved colleges yet"
            description="Click the heart icon on any college card from the Dashboard to bookmark it here."
            actionText="Explore Colleges"
            onAction={() => (window.location.href = "/")}
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedColleges.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
                isSaved
                isComparing={compareIds.includes(college.id)}
                onSaveToggle={handleSaveToggle}
                onCompareToggle={handleCompareToggle}
              />
            ))}
          </div>
        )}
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
