import { AssignDeviceModal } from "@/components/AssignDeviceModal"
import { CreateDeviceModal } from "@/components/CreateDeviceModal"
import { DevicesTable} from "@/components/DevicesTable"
import { PageHeader } from "@/components/PageHeader"
import { createClient } from "@/lib/supabase/server"
import { verifyAdminSession } from "@/lib/dal"
import { toDeviceDTOList } from "@/lib/dto/device"
export default async function Devices(){
    await verifyAdminSession()
    const supabase= await createClient()
    const [
        { data: locations, error: locationsError },
        { data: devices, error: devicesError },
        { data: devicesUnassigned, error: unassignedError}
    ]= await Promise.all([
        supabase.from('locations').select('id, nombre_sede').order('nombre_sede'),
        supabase.from('devices').select('*, locations(nombre_sede)').order('fecha_asignacion', { ascending: false, nullsFirst: false}),
        supabase.from('devices').select('id, serial, location_id')
    ])
    const error = locationsError ?? devicesError ?? unassignedError
    if(error){
        console.error("Error cargando dispositivos:", error)
        throw new Error("No se pudieron cargar los dispositivos")
    }
  return(
        <main className="max-w-7xl mx-auto p-8">
            <PageHeader title="Dispositivos" subtitle="Gestión de dispositivos médicos y su asignación a sedes.">
                <div className="flex flex-wrap gap-3">
                    <CreateDeviceModal locations={locations ?? []} />
                    <AssignDeviceModal locations={locations ?? []} devicesUnassigned={devicesUnassigned ?? []} />
                </div>
            </PageHeader>
            <DevicesTable devices={toDeviceDTOList(devices ?? [])}/>
        </main>
    )
}