"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Heart,
  GitCompare,
  MapPin,
  Star,
  Trophy,
  Briefcase,
  IndianRupee,
  BookOpen,
  GraduationCap,
} from "lucide-react";

import { colleges } from "@/data/colleges";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSavedColleges, saveColleges, getCompareColleges, saveCompareColleges } from "@/utils/storage";

interface Props {
  params: Promise<{ id: string }>;
}

const METRIC_ROWS = [
  {
    icon: Trophy,
    color: "bg-blue-100 text-blue-700",
    label: "NIRF Ranking",
    key: "ranking" as const,
    format: (v: number) => `Rank #${v}`,
  },
  {
    icon: Star,
    color: "bg-amber-100 text-amber-700",
    label: "Student Rating",
    key: "rating" as const,
    format: (v: number) => `${v} / 5.0`,
  },
  {
    icon: IndianRupee,
    color: "bg-emerald-100 text-emerald-700",
    label: "Annual Tuition",
    key: "fees" as const,
    format: (v: number) => `₹${v.toLocaleString()}`,
  },
  {
    icon: Briefcase,
    color: "bg-purple-100 text-purple-700",
    label: "Placement Rate",
    key: "placementRate" as const,
    format: (v: string) => v,
  },
];

export default function CollegeDetailPage({ params }: Props) {
  const router = useRouter();
  const { id } = use(params);
  const collegeId = Number(id);
  const college = colleges.find((c) => c.id === collegeId);

  const [isSaved, setIsSaved] = useState(false);
  const [isComparing, setIsComparing] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setIsSaved(getSavedColleges().includes(collegeId));
    setIsComparing(getCompareColleges().includes(collegeId));
  }, [collegeId]);

  if (!college) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <Card className="max-w-sm w-full text-center p-8">
          <GraduationCap className="mx-auto mb-4 h-12 w-12 text-slate-300" />
          <h2 className="text-lg font-bold text-slate-800">College not found</h2>
          <p className="mt-2 text-sm text-slate-500">
            The college you are looking for doesn&apos;t exist in our system.
          </p>
          <Button className="mt-6 w-full cursor-pointer" onClick={() => router.push("/")}>
            Back to Dashboard
          </Button>
        </Card>
      </main>
    );
  }

  const handleSaveToggle = () => {
    const saved = getSavedColleges();
    const updated = saved.includes(collegeId)
      ? saved.filter((s) => s !== collegeId)
      : [...saved, collegeId];
    setIsSaved(updated.includes(collegeId));
    saveColleges(updated);
  };

  const handleCompareToggle = () => {
    const compare = getCompareColleges();
    const updated = compare.includes(collegeId)
      ? compare.filter((c) => c !== collegeId)
      : [...compare, collegeId];
    setIsComparing(updated.includes(collegeId));
    saveCompareColleges(updated);
  };

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      {/* ── Hero Image Banner ── */}
      <div className="relative h-72 overflow-hidden bg-slate-800 md:h-96">
        <img
          src={college.image}
          alt={college.name}
          className="h-full w-full object-cover opacity-75"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />

        {/* Breadcrumb + back */}
        <div className="absolute left-4 top-4 sm:left-8 sm:top-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/20 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm hover:bg-white/30 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Dashboard
          </Link>
        </div>

        {/* Title & location on image */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-6 sm:px-8">
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge className="bg-indigo-600 text-white border-transparent text-xs font-bold px-2.5 py-1">
              NIRF Rank #{college.ranking}
            </Badge>
            <Badge className="bg-amber-500 text-white border-transparent text-xs font-bold px-2.5 py-1">
              ⭐ {college.rating} Rating
            </Badge>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight leading-tight drop-shadow">
            {college.name}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-300">
            <MapPin className="h-4 w-4" />
            {college.location}, India
          </p>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Action Card that overlaps the banner */}
        <Card className="mb-8 border border-slate-200 bg-white shadow-md">
          <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              {college.overview}
            </p>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button
                variant={isSaved ? "default" : "outline"}
                disabled={!isMounted}
                onClick={handleSaveToggle}
                className={`gap-2 cursor-pointer transition ${
                  isSaved
                    ? "bg-rose-500 hover:bg-rose-600 text-white border-transparent"
                    : "border-slate-200 text-slate-700 hover:border-rose-300 hover:text-rose-600"
                }`}
              >
                <Heart className={`h-4 w-4 ${isSaved ? "fill-white" : ""}`} />
                {isSaved ? "Saved" : "Save"}
              </Button>
              <Button
                variant={isComparing ? "default" : "outline"}
                disabled={!isMounted}
                onClick={handleCompareToggle}
                className={`gap-2 cursor-pointer transition ${
                  isComparing
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white border-transparent"
                    : "border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-600"
                }`}
              >
                <GitCompare className="h-4 w-4" />
                {isComparing ? "In Comparison" : "Compare"}
              </Button>
              {isComparing && (
                <Link href="/compare">
                  <Button className="bg-indigo-600 text-white hover:bg-indigo-700 gap-2 cursor-pointer">
                    <GitCompare className="h-4 w-4" />
                    View Compare →
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>

        {/* ── Two-column grid ── */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* Left: branches */}
          <div className="md:col-span-2 space-y-6">
            <Card className="border border-slate-200 bg-white shadow-sm">
              <CardHeader className="flex flex-row items-center gap-2 pb-3">
                <BookOpen className="h-5 w-5 text-indigo-600" />
                <CardTitle className="text-base font-bold text-slate-800">Offered Branches</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {college.branches.map((branch) => (
                    <span
                      key={branch}
                      className="rounded-xl border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700"
                    >
                      {branch}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: quick metrics */}
          <div className="space-y-4">
            {METRIC_ROWS.map(({ icon: Icon, color, label, key, format }) => (
              <div
                key={key}
                className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${color}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase font-semibold tracking-widest text-slate-400">
                    {label}
                  </p>
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  <p className="mt-0.5 text-sm font-bold text-slate-800">{(format as any)(college[key])}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
