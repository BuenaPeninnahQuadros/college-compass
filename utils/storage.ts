const SAVED_KEY = "saved_colleges";
const COMPARE_KEY = "compare_colleges";

export function getSavedColleges(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem(SAVED_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveColleges(ids: number[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
}

export function getCompareColleges(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const compare = localStorage.getItem(COMPARE_KEY);
    return compare ? JSON.parse(compare) : [];
  } catch {
    return [];
  }
}

export function saveCompareColleges(ids: number[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(COMPARE_KEY, JSON.stringify(ids));
}
