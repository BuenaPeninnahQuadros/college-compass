"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, GitCompare, Trash2, Plus, ExternalLink, CheckCircle } from "lucide-react";

import { colleges } from "@/data/colleges";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/EmptyState";
import { getCompareColleges, saveCompareColleges } from "@/utils/storage";

type RowKey = "ranking" | "rating" | "fees" | "placementRate" | "branches";

interface MetaRow {
  label: string;
  key: RowKey;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: (val: any, all: any[]) => React.ReactNode;
  // fn to get the numeric "score" for highlighting the best value
  score?: (val: unknown) => number;
}

const ROWS: MetaRow[] = [
  {
    label: "NIRF Ranking",
    key: "ranking",
    score: (v) => -(v as number), // lower rank number = better
    render: (v) => <span className="font-bold">#{v}</span>,
  },
  {
    label: "Student Rating",
    key: "rating",
    score: (v) => v as number,
    render: (v) => (
      <span className="font-bold">
        ⭐ {v} <span className="text-xs font-normal text-slate-400">/ 5.0</span>
      </span>
    ),
  },
  {
    label: "Annual Fees",
    key: "fees",
    score: (v) => -(v as number), // lower fees = better
    render: (v) => (
      <span className="font-bold">
        ₹{(v as number).toLocaleString()}
      </span>
    ),
  },
  {
    label: "Placement Rate",
    key: "placementRate",
    score: (v) => parseFloat((v as string).replace("%", "")),
    render: (v) => <span className="font-bold">{v}</span>,
  },
  {
    label: "Branches Offered",
    key: "branches",
    render: (v: string[]) => (
      <div className="flex flex-wrap gap-1">
        {v.map((b) => (
          <Badge key={b} variant="outline" className="text-[11px] bg-slate-50">
            {b}
          </Badge>
        ))}
      </div>
    ),
  },
];

export default function ComparePage() {
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setCompareIds(getCompareColleges());
  }, []);

  const selected = useMemo(
    () => compareIds.map((id) => colleges.find((c) => c.id === id)).filter(Boolean) as typeof colleges,
    [compareIds]
  );

  const available = useMemo(
    () => colleges.filter((c) => !compareIds.includes(c.id)),
    [compareIds]
  );

  const handleRemove = (id: number) => {
    const updated = compareIds.filter((c) => c !== id);
    setCompareIds(updated);
    saveCompareColleges(updated);
  };

  const handleAdd = (id: number) => {
    if (compareIds.length >= 4) return;
    const updated = [...compareIds, id];
    setCompareIds(updated);
    saveCompareColleges(updated);
  };

  if (!isMounted) {
    return (
      <main className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto max-w-7xl space-y-4 animate-pulse">
          <div className="h-8 w-48 rounded bg-slate-200" />
          <div className="h-64 rounded-2xl bg-slate-200" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      {/* ── Header ── */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-indigo-600 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Dashboard
            </Link>
            <h1 className="mt-1 flex items-center gap-2 text-2xl font-extrabold text-slate-800">
              <GitCompare className="h-6 w-6 text-indigo-600" />
              Side-by-Side Comparison
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              Comparing {selected.length} college{selected.length !== 1 ? "s" : ""}
              {available.length > 0 && compareIds.length < 4 && " — add up to 4 total"}
            </p>
          </div>

          {/* Add college picker */}
          {available.length > 0 && compareIds.length < 4 && (
            <div className="flex items-center gap-2">
              <Plus className="h-4 w-4 text-indigo-600 shrink-0" />
              <select
                id="add-to-compare"
                value=""
                onChange={(e) => e.target.value && handleAdd(Number(e.target.value))}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 cursor-pointer"
              >
                <option value="">Add a College…</option>
                {available.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {selected.length === 0 ? (
          <EmptyState
            title="Nothing to compare yet"
            description="Go to the dashboard and check the Compare box on at least two colleges, or add them here from the dropdown above."
            actionText="Browse Colleges"
            onAction={() => (window.location.href = "/")}
          />
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-sm" style={{ minWidth: `${220 + selected.length * 200}px` }}>
              {/* ── Column Headers ── */}
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70">
                  <th className="w-44 p-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Criteria
                  </th>
                  {selected.map((college) => (
                    <th key={college.id} className="p-4 text-left border-l border-slate-100">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-bold text-slate-800 leading-tight line-clamp-1">
                            {college.name}
                          </p>
                          <p className="text-xs text-slate-400 font-normal mt-0.5">{college.location}</p>
                        </div>
                        <button
                          onClick={() => handleRemove(college.id)}
                          className="mt-0.5 shrink-0 rounded-md p-1 text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition cursor-pointer"
                          title="Remove"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {/* ── Image row ── */}
                <tr className="border-b border-slate-100">
                  <td className="p-4 text-xs font-semibold text-slate-500 bg-slate-50/30 align-top">Campus</td>
                  {selected.map((college) => (
                    <td key={college.id} className="p-4 border-l border-slate-100">
                      <div className="h-28 w-full overflow-hidden rounded-xl bg-slate-100">
                        <img
                          src={college.image}
                          alt={college.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </td>
                  ))}
                </tr>

                {/* ── Data rows ── */}
                {ROWS.map((row, ri) => {
                  // compute best value if scoring function exists
                  const scores = row.score
                    ? selected.map((c) => row.score!(c[row.key]))
                    : null;
                  const bestScore = scores ? Math.max(...scores) : null;

                  return (
                    <tr
                      key={row.key}
                      className={`border-b border-slate-100 ${ri % 2 === 0 ? "" : "bg-slate-50/30"}`}
                    >
                      <td className="p-4 text-xs font-semibold text-slate-500 bg-slate-50/30 align-middle whitespace-nowrap">
                        {row.label}
                      </td>
                      {selected.map((college) => {
                        const val = college[row.key];
                        const score = row.score ? row.score(val) : null;
                        const isBest = score !== null && score === bestScore && selected.length > 1;

                        return (
                          <td
                            key={college.id}
                            className={`p-4 border-l border-slate-100 align-middle ${
                              isBest ? "bg-emerald-50" : ""
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              {row.render(val, selected.map((c) => c[row.key]))}
                              {isBest && (
                                <CheckCircle className="h-4 w-4 shrink-0 text-emerald-500" />
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}

                {/* ── Link row ── */}
                <tr>
                  <td className="p-4 bg-slate-50/30" />
                  {selected.map((college) => (
                    <td key={college.id} className="p-4 border-l border-slate-100">
                      <Link href={`/college/${college.id}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full gap-1.5 text-indigo-600 border-indigo-100 hover:bg-indigo-50 cursor-pointer"
                        >
                          View Details
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
