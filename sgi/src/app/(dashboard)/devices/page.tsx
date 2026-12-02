import { AssignDeviceModal } from "@/components/AssignDeviceModal"
import { CreateDeviceModal } from "@/components/CreateDeviceModal"
import { DevicesTable} from "@/components/Devices-table"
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
            <div  className="flex items-center justify-between">
                <div className="grid grid-cols-1 mb-4">
                    <h1 className="text-3xl font-bold mb-4">Dispositivos</h1>
                    <h2 className="text-xs font-light opacity-75">Gestión de dispositivos médicos y su asignación a sedes.</h2> 
                </div>
                <div className="md:grid grid-cols-1 ml-5 lg:grid-cols-2 gap-4">
               
                    <CreateDeviceModal locations={locations ?? []} />
                    <AssignDeviceModal locations={locations ?? []} devicesUnassigned={devicesUnassigned ?? []} />
                </div>
            </div>
            <div className="mb-4">
            </div>
            <DevicesTable devices={toDeviceDTOList(devices ?? [])}/>
        </main>
    )
}