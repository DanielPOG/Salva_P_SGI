import { CompaniesTable } from "@/components/companies-table";
import { createClient } from "@/lib/supabase/server";
import { toCompanyDTOList } from "@/lib/dto/company"
import { CreateCompanyModal } from "@/components/CreateCompanyModal"
import { verifyAdminSession } from "@/lib/dal"

export default async function Companies(){
    await verifyAdminSession()
    const supabase= await createClient()
    const { data, error } = await supabase
    .from('companies')
    .select(`
        id,
        nombre,
        NIT,
        fecha_creacion,
        locations (
        id,
        nombre_sede,
        ciudad,
        direccion,
        estado,
        company_id
        )
    `)
    if (error) {
        console.error("Error al cargar compañias:", error)
        throw new Error("No se puedieron cargar compañias")
    }
    const companies = toCompanyDTOList(data)
    return(
        <main className="max-w-7xl mx-auto p-8">
            <div className="flex items-center justify-between">
                <div className="grid grid-cols-1 mb-4">
                    <h1 className="text-3xl font-bold mb-4">Compañías</h1>
                    <h2 className="text-xs font-light opacity-75">Gestión de compañías y sus respectivas sedes.</h2>
                </div>
                <CreateCompanyModal />
            </div>
            <CompaniesTable companies={companies} />
        </main>
    )
}