import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function CollegeCardSkeleton() {
  return (
    <Card className="flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm">
      {/* image */}
      <Skeleton className="h-48 w-full rounded-none" />
      <CardContent className="flex flex-1 flex-col gap-3 p-4">
        {/* title */}
        <div className="space-y-1.5">
          <Skeleton className="h-4 w-3/4 rounded" />
          <Skeleton className="h-3 w-1/3 rounded" />
        </div>
        {/* badges */}
        <div className="flex gap-2">
          <Skeleton className="h-5 w-14 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        {/* fees */}
        <Skeleton className="h-4 w-1/4 rounded" />
        {/* branches */}
        <div className="flex gap-1.5">
          <Skeleton className="h-5 w-10 rounded-md" />
          <Skeleton className="h-5 w-10 rounded-md" />
          <Skeleton className="h-5 w-10 rounded-md" />
        </div>
        {/* footer */}
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
          <Skeleton className="h-4 w-20 rounded" />
          <Skeleton className="h-7 w-24 rounded-lg" />
        </div>
      </CardContent>
    </Card>
  );
}
