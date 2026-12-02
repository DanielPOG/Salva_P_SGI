import type { Tables } from "./supabase"

export type Device= Tables<"devices">


export type DeviceWithLocation = Device & {
    locations: {nombre_sede: string} | null
}