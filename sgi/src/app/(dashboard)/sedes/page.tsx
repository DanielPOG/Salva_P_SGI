import {createClient } from "@/lib/supabase/server"
import { LocationsTable } from '@/components/locations-table'
import { CreateLocationModal } from "@/components/CreateLocationModal";
import { verifyAdminSession } from "@/lib/dal"
import { toLocationDTOList } from "@/lib/dto/location"
import type { Database } from "@/types/supabase"

type LocationRow = Pick<
  Database["public"]["Tables"]["locations"]["Row"],
  "id" | "company_id" | "nombre_sede" | "ciudad" | "direccion" | "estado"
>

type CompanyLookup = Pick<
  Database["public"]["Tables"]["companies"]["Row"],
  "id" | "nombre"
>

export default async function Home() {
  await verifyAdminSession()
  const supabase= await createClient()
  const {data, error } = await supabase
    .from("locations")
  .select(`
    id,
    company_id,
    nombre_sede,
    ciudad,
    direccion,
    estado
    `)
    .order("nombre_sede")
    if (error) {
        return <p className="text-red-600">Error al cargar empresas</p>
    }
  const { data: companies } = await supabase
  .from('companies')
    .select('id, nombre')
    .order('nombre')
  const locationRows = (data ?? []) as LocationRow[]
  const companyRows = (companies ?? []) as CompanyLookup[]
  const locations = toLocationDTOList(locationRows, companyRows)
  return (
    <main className="max-w-7xl mx-auto p-8">
      <div  className="flex items-center justify-between">
        <div className="grid grid-cols-1 mb-4">
          <h1 className="text-3xl font-bold mb-4">Sedes</h1>
          <h2 className="text-xs font-light opacity-75">Ubicaciones de la red y dispositivos asignados a cada una.</h2>
        </div>
        <CreateLocationModal companies={companies ?? []} />
      </div>
      <LocationsTable locations={locations} />
    </main>
  );
}
