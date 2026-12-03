"use client"
import {useState} from "react"
import { SearchInput } from "./table/SearchInput"
import { useRouter } from "next/navigation"
import { NewCompanyForm } from "./NewCompanyForm"
import { Modal } from "./Modal"
import type { CompanyDTO } from '@/lib/dto/company'
import { useDebouncedValue } from "@/hooks/useDebouncedValue"


export function CompaniesTable({companies}: {companies: CompanyDTO[]}){
    
    const [search, setSearch] = useState("")
    const debouncedSearch = useDebouncedValue(search)

    const filtered = companies.filter((company) =>
        company.nombre.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    const [isOpen, setIsOpen] = useState(false)
    const [selectedCompany, setSelectedCompany] = useState<CompanyDTO | null>(null)
    const router = useRouter()
  
    const handleSuccess = () => {
      setIsOpen(false)
        setSelectedCompany(null)
      router.refresh() 
    }
    
    return (
        <div className="rounded-xl border border-border bg-white shadow-sm p-6">
          <SearchInput
            search={search}
            setSearch={setSearch}
            placeholder="Buscar por nombre de compañía..."
          />
          <div className="overflow-x-auto overflow-y-scroll max-h-96 rounded-xl border border-border bg-white shadow-sm">
          
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-muted">
                  <th className="px-6 py-4 text-left">nombre</th>
                  <th className="px-6 py-4 text-left">NIT</th>
                  <th className="px-6 py-4 text-left">Sede</th>
                  <th className="px-6 py-4 text-left">Fecha de Creación</th>
                  <th className="px-6 py-4 text-left">Acciones</th>

                </tr>
              </thead>
              <tbody>
              {filtered.map((company) => (
                <tr key={company.id} className="hover:bg-accent transition-colors">
                  <td className="p-3">{company.nombre}</td>
                  <td className="p-3">{company.NIT}</td>
                  <td className="p-3">
                    {company.primeraSede
                      ? `${company.primeraSede.nombre_sede} (${company.primeraSede.ciudad})`
                      : "Sin Sede"
                    }
                  </td>
                  <td className="p-3">
                    {company.fechaCreacion}
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => {
                        setSelectedCompany(company)
                        setIsOpen(true)
                      }}
                      className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90"
                    >
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            </table>
            {selectedCompany && (
              <Modal
                isOpen={isOpen}
                onClose={() => {
                  setIsOpen(false)
                  setSelectedCompany(null)
                }}
                title={`Actualizar compañía: ${selectedCompany.nombre}`}
              >
                <NewCompanyForm mode="update" initialData={selectedCompany} onSuccess={handleSuccess} />
              </Modal>
            )}

            {filtered.length === 0 && (
              <p className="text-center text-muted-foreground mt-4">No se encontraron compañías.</p>
            )}
          </div>
        </div>
        )
}