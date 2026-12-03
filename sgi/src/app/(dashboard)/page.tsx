import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { ChartBar } from "@/components/ChartBar";
import { ChartPieDonutText } from "@/components/ChartPie";
import { createClient } from "@/lib/supabase/server"
import { Building, MonitorSmartphone } from "lucide-react";
import { verifyAdminSession } from "@/lib/dal";
export default async function Home(){
    await verifyAdminSession()
    const supabase = await createClient()
    const [
        { count: countDevice , error: e1},
        { count: countDeviceAssigned, error: e2},
        { count: countLocation, error: e3 },
        { count: countCompany, error: e4 },
        { data: sedes, error: e5 },
        { data: devicesFecha, error: e6},
    ] = await Promise.all([
        supabase.from("devices").select("*", { count: "exact", head: true }),
        supabase.from("devices").select("*", { count: "exact", head: true }).not("location_id", "is", null),
        supabase.from("locations").select("*", { count: "exact", head: true }).eq("estado", true),
        supabase.from("companies").select("*", { count: "exact", head: true }),
        supabase.from("locations").select("nombre_sede, devices(serial)"),
        supabase.from("devices").select("fecha_asignacion"),
    ])
    const error =  e1 ?? e2 ?? e3 ?? e4 ?? e5 ?? e6
    if(error){
        console.error("Error carga:", error)
        throw new Error("No se pudieron cargar los datos")
    }
    return(
        <main className="max-w-7xl mx-auto p-8">
            <PageHeader
                title="Dashboard"
                subtitle="Resumen del inventario, sedes y mantenimiento de dispositivos médicos."
            />
            <article>
                <section className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <Card number={countDevice?.toString() || "0"} sedes={countDeviceAssigned?.toString() || "0"} icon={<MonitorSmartphone />} subtitle="Dispositivos Asignados">
                        <p>Dispositivos Totales</p>
                    </Card>
                    <Card number={countCompany?.toString() || "0"} sedes={countLocation?.toString() || "0"} icon={<Building />} subtitle="Sedes Activas">
                        <p>Compañías</p>
                    </Card>
                </section>
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <ChartBar devicesFecha={devicesFecha || []} />
                    <ChartPieDonutText data={sedes || []}/>
                </section>
            </article>
        </main>
    )
}