import { CompaniesTable } from "@/components/CompaniesTable";
import { createClient } from "@/lib/supabase/server";
import { toCompanyDTOList } from "@/lib/dto/company"
import { CreateCompanyModal } from "@/components/CreateCompanyModal"
import { verifyAdminSession } from "@/lib/dal"
import { PageHeader } from "@/components/PageHeader";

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
            <PageHeader title="Compañías" subtitle="Gestión de compañías y sus respectivas sedes.">
                <CreateCompanyModal />
            </PageHeader>
            <CompaniesTable companies={companies} />
        </main>
    )
}