"use client"
import {useState} from "react"
import {deleteLocation} from "@/app/actions"
import { useRouter } from "next/navigation"
import { SearchInput } from "./table/SearchInput"
import { LocationDTO } from "@/lib/dto/location"
import { useDebouncedValue } from "@/hooks/useDebouncedValue"
import { StatusBadge } from "./StatusBadge"

export  function LocationsTable({locations}: {locations: LocationDTO[]} ) {
    const [search, setSearch] = useState("")
    const debouncedSearch = useDebouncedValue(search)
    const router = useRouter()

    const filtered = locations.filter((loc) =>
        loc.nombreSede.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    const handleDelete = async (e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>, id: string) => {
       e.preventDefault()
       const Swal = (await import("sweetalert2")).default
       const result = await Swal.fire({
            title: '¿Estás seguro?',
            text: "¡No podrás revertir esta acción!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar',
            customClass: {
                popup: 'bg-white rounded-2xl p-6 shadow-xl border border-border',
                title: 'text-xl font-bold text-foreground',
                confirmButton: 'bg-destructive hover:bg-destructive/90 text-white font-medium py-2 px-4 rounded-lg transition duration-200',
                cancelButton: 'bg-muted hover:bg-accent text-foreground font-medium py-2 px-4 rounded-lg mr-3'
            },
            buttonsStyling: false
        })
        if (!result.isConfirmed) return

        try{
          await deleteLocation(id)
          router.refresh()
          Swal.fire({
                      title: '¡Eliminado!',
                      text: 'La sede ha sido eliminada correctamente.',
                      icon: 'success',
                      customClass: { confirmButton: 'bg-success text-white py-2 px-4 rounded-lg' },
                      buttonsStyling: false
                    })
        }catch(error){
          console.error(error)
          Swal.fire("Error", "No se pudo eliminar la sede", "error")
        }
    }
    return (
    <div className="rounded-xl border border-border bg-white shadow-sm p-6">
      <SearchInput
        search={search}
        setSearch={setSearch}
        placeholder="Buscar por nombre de sede..."
      />
      <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-sm">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-muted">
              <th className="px-6 py-4 text-left">Sede</th>
              <th className="px-6 py-4 text-left">Compañía</th>
              <th className="px-6 py-4 text-left">Ciudad</th>
              <th className="px-6 py-4 text-left">Estado</th>
              <th className="px-6 py-4 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((loc) => (
              <tr key={loc.id} className=" hover:bg-accent transition-colors">
                <td className="p-3">{loc.nombreSede}</td>
                <td className="p-3">{loc.company?.nombre ?? 'Sin compañía'}</td>
                <td className="p-3">{loc.ciudad}</td>
                <td className="p-3">
                  <StatusBadge active={loc.estado} />
                </td>
                <td className="p-3">
                  <form onSubmit={(e) => handleDelete(e, loc.id)}>
                    <button type="submit" className="text-destructive hover:underline">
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
        <p className="text-center text-muted-foreground mt-4">No se encontraron sedes.</p>
      )}
    </div>
    )
}