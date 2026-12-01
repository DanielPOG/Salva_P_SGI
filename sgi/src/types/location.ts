import { Company } from "./company";

export interface Location{
    id: string;
    nombre_sede: string;
    ciudad: string;
    direccion: string;
    estado: boolean;
}

export interface LocationRow extends Location {
  company_id: number;
}

export type LocationWithCompany = LocationRow & {
  companies: Company[]
}