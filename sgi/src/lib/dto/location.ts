import "server-only"
import type { Database } from "@/types/supabase"

export type CompanyLookup = {
    id: string | number
    nombre: string
}

export type LocationDTOInputRow = Pick<
    Database["public"]["Tables"]["locations"]["Row"],
    "id" | "company_id" | "nombre_sede" | "ciudad" | "direccion" | "estado"
>

export interface LocationDTO{
    id: string
    nombreSede: string
    ciudad: string
    direccion: string
    estado:boolean 
    company: CompanyLookup | null
}

export function toLocationDTO(rows: LocationDTOInputRow, companies: CompanyLookup[]): LocationDTO {
    const companyById = new Map(companies.map((item) => [String(item.id), item]))
    const company = companyById.get(String(rows.company_id)) ?? null

    return {
        id: String(rows.id),
        nombreSede: rows.nombre_sede,
        ciudad: rows.ciudad,
        direccion: rows.direccion,
        estado: rows.estado,
        company,

    }
}

export function toLocationDTOList(rows: LocationDTOInputRow[], companies: CompanyLookup[]): LocationDTO[]{
    return rows.map((row) => toLocationDTO(row, companies))
}