import { Company } from "./company";
import type { Tables } from "./supabase"

export type Location = Tables<"locations">
export type LocationRow = Location
export type LocationWithCompany = LocationRow & {
  companies: Company[]
}