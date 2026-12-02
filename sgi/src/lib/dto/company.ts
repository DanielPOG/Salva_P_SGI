import "server-only"

import type { Company } from "@/types/company"
import type { LocationRow } from "@/types/location"

interface CompanyWithLocationsRow extends Company {
  locations: LocationRow[] | null // PostgREST puede devolver null si no hay sedes
}

export interface CompanyDTO {
  id: string
  nombre: string
  NIT: string
  fechaCreacion: string
  locations: {
    id: string
    nombreSede: string
    ciudad: string
    direccion: string
    estado: boolean
  }[]
}

export function toCompanyDTO(row: CompanyWithLocationsRow): CompanyDTO {
  return {
    id: String(row.id),
    nombre: row.nombre,
    NIT: row.NIT,
    fechaCreacion: row.fecha_creacion,
    locations: (row.locations ?? []).map((loc) => ({
      id: String(loc.id),
      nombreSede: loc.nombre_sede,
      ciudad: loc.ciudad,
      direccion: loc.direccion,
      estado: loc.estado,
    })),
  }
}

export function toCompanyDTOList(rows: CompanyWithLocationsRow[]): CompanyDTO[] {
  return rows.map(toCompanyDTO)
}
