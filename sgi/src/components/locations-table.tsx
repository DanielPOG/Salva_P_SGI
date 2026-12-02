"use client"
import {useEffect, useState} from "react"
import Swal from "sweetalert2"
import {deleteLocation} from "@/app/actions"
import { useRouter } from "next/navigation"
import { SearchInput } from "./table/SearchInput"
import { LocationDTO } from "@/lib/dto/location"

export  function LocationsTable({locations}: {locations: LocationDTO[]} ) {
    const [search, setSearch] = useState('')
    const router = useRouter()
    const [debouncedSearch, setDebouncedSearch] = useState('')
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(search)
        }, 400) 
        return () => {
            clearTimeout(handler)
        }
      }, [search])
    const filtered = locations.filter((loc) =>
        loc.nombreSede.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    const handleDelete = async (e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>, id: string) => {
       e.preventDefault()
               Swal.fire({
            title: '¿Estás seguro?',
            text: "¡No podrás revertir esta acción!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar',
            customClass: {
                popup: 'bg-white rounded-2xl p-6 shadow-xl border border-gray-100',
                title: 'text-xl font-bold text-gray-800',
                confirmButton: 'bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200',
                cancelButton: 'bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg mr-3'
            },
            buttonsStyling: false
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteLocation(id)
                    router.refresh()
                    Swal.fire({
                        title: '¡Eliminado!',
                        text: 'La sede ha sido eliminada correctamente.',
                        icon: 'success',
                        customClass: { confirmButton: 'bg-green-500 text-white py-2 px-4 rounded-lg' },
                        buttonsStyling: false
                    })
                } catch (error) {
                    Swal.fire('Error', 'No se pudo eliminar la sede.', 'error')
                    console.error(error)
                }
            }
        })
    }
    return (
    <div className="rounded-xl border border-gray-400 bg-white shadow-sm p-6">
      <SearchInput
        search={search}
        setSearch={setSearch}
        placeholder="Buscar por nombre de sede..."
      />
      <div className="overflow-x-auto rounded-xl border border-gray-400 bg-white shadow-sm">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-6 py-4 text-left">Sede</th>
              <th className="px-6 py-4 text-left">Compañía</th>
              <th className="px-6 py-4 text-left">Ciudad</th>
              <th className="px-6 py-4 text-left">Estado</th>
              <th className="px-6 py-4 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((loc) => (
              <tr key={loc.id} className=" hover:bg-slate-200 transition-colors">
                <td className="p-3">{loc.nombreSede}</td>
                <td className="p-3">{loc.company?.nombre ?? 'Sin compañía'}</td>
                <td className="p-3">{loc.ciudad}</td>
                <td className="p-3">
                  {loc.estado ? 
                    <span className="rounded-full bg-green-100 text-green-700 px-3 py-1 text-sm">
                    Activo
                    </span>
                  : <span className="rounded-full bg-red-100 text-red-700 px-3 py-1 text-sm">
                    Inactivo
                    </span>}
                  </td>
                <td className="p-3">
                  <form onSubmit={(e) => handleDelete(e, loc.id)}>
                    <button type="submit" className="text-red-500 hover:underline">
                      Eliminar
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-gray-500 mt-4">No se encontraron sedes.</p>
      )}
    </div>
    )
}