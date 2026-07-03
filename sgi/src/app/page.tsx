import { Card } from "@/components/Card";
import { ChartBar } from "@/components/ChartBar";
import { ChartPieDonutText } from "@/components/ChartPie";
import { createClient } from "@/lib/supabase/server"
import { Building, MonitorSmartphone } from "lucide-react";
export default async function Home(){
    // obtener conteo de devices total
    const { count: countDevice } = await createClient()
    .from("devices")
    .select("*", { count: "exact", head: true });
    // TODO: arreglar el caso de uso es function de asignar
    const { count: countDeviceAssigned } = await createClient()
    .from("devices")
    .select("*", { count: "exact", head: true })
    .not("location_id", "is", null);
    // contoeo de sedes activas 
    const { count: countLocation } = await createClient()
    .from("locations")
    .select("*", { count: "exact", head: true })
    .eq("estado", true);
    // conteo de compañias activas 
    const { count: countCompany} = await createClient()
    .from("companies")
    .select("*", {count:"exact", head: true });

    const { data: sedes}= await createClient()
    .from("locations")
    .select("nombre_sede, devices(serial)")
    const { data: devicesFecha } = await createClient()
    .from("devices")
    .select("fecha_asignacion");
    return(
        <main className="max-w-7xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
            <h2 className="text-xs font-light opacity-75">Resumen del inventario, sedes y mantenimiento de dispositivos médicos.</h2>
            <article className="mt-6">
                <section className="grid grid-cols-1 mb-2 md:grid-cols-2 mb-3 xl:grid-cols-2 gap-6 mb-5">
                    <Card number={countDevice?.toString() || "0"} sedes={countDevice?.toString() || "0"} icon={<MonitorSmartphone />} subtitle="Dispositivos Asignados">
                        <p className="text-[0.800rem] font-light opacity-75">Dispositivos Totales</p>
                    </Card>
                    <Card number={countCompany?.toString() || "0"} sedes={countLocation?.toString() || "0"} icon={<Building />} subtitle="Sedes Activas">
                        <p className="text-[0.800rem] font-light opacity-75">Compañías</p>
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