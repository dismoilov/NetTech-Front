export function asArray<T = any>(payload: any): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && Array.isArray(payload.results)) return payload.results as T[]; // DRF pagination
  if (payload && Array.isArray(payload.items)) return payload.items as T[];
  return [];
}