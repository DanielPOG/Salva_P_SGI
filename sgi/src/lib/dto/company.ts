import "server-only"

import type { Company } from "@/types/company"
import type { LocationRow } from "@/types/location"
import { formatTimestamp } from "@/lib/utils"
interface CompanyWithLocationsRow extends Company {
  locations: LocationRow[] | null // PostgREST puede devolver null si no hay sedes
}

export interface CompanyDTO {
  id: string
  nombre: string
  NIT: string
  fechaCreacion: string
  primeraSede: { nombre_sede: string ; ciudad: string } | null
}

export function toCompanyDTO(row: CompanyWithLocationsRow): CompanyDTO {
  const first = row.locations?.[0]
  return {
    id: String(row.id),
    nombre: row.nombre,
    NIT: row.NIT,
    fechaCreacion: formatTimestamp(row.fecha_creacion),
    primeraSede: first ? { nombre_sede: first.nombre_sede, ciudad: first.ciudad }: null,
  }
}

export function toCompanyDTOList(rows: CompanyWithLocationsRow[]): CompanyDTO[] {
  return rows.map(toCompanyDTO)
}
