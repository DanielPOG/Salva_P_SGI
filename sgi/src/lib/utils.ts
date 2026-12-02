import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function todayISODate(timeZone = "America/Bogota"): string{
  return new Date().toLocaleDateString("en-CA", { timeZone })
}
export function formatDate(value: string | null): string{
  if(!value) return "Sin asignar"
  const [y,m,d] = value.slice(0,10).split("-").map(Number)
  return new Date(y, m - 1, d).toLocaleDateString("es-CO")
}

export function formatTimestamp(value: string, timeZone = "America/Bogota"): string{
  return new Date(value).toLocaleDateString("es-CO", {timeZone})
}