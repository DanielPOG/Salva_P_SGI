import {createClient } from "@/lib/supabase/server"
import { LocationsTable } from '@/components/LocationsTable'
import { CreateLocationModal } from "@/components/CreateLocationModal";
import { verifyAdminSession } from "@/lib/dal"
import { toLocationDTOList } from "@/lib/dto/location"
import { PageHeader } from "@/components/PageHeader";
import { CreateCompanyModal } from "@/components/CreateCompanyModal";



export default async function Sedes() {
  await verifyAdminSession()
  const supabase= await createClient()
  const [
    { data, error: locationsError},
    { data: companies, error: companiesError,}
  ]= await Promise.all([
    supabase.from("locations")
      .select("id, company_id, nombre_sede, ciudad, direccion, estado"),
    supabase.from("companies").select("id, nombre").order("nombre")
  ])
  const error = locationsError ?? companiesError
  if(error){
    console.error("Error cargando sedes:", error)
    throw new Error("No se pudieron cargar las sedes")
  }
  const locationRows = (data ?? []) 
  const companyRows = (companies ?? []) 
  const locations = toLocationDTOList(locationRows, companyRows)
  return (
    <main className="max-w-7xl mx-auto p-8">
      <PageHeader title="Sedes" subtitle="Gestión de sedes y sus respectivos dispositivos.">
        <CreateLocationModal companies={companies ?? []} />
      </PageHeader>
      <LocationsTable locations={locations} />
    </main>
  );
}
