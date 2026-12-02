import { LocationRow } from "./location";
import type { Tables } from "./supabase"

export type Company = Tables<"companies">
export type CompanyWithLocations = Company & {
  locations: LocationRow[];
};