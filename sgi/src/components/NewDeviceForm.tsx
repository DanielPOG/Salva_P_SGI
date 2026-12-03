"use client"

import { useActionState } from "react"
import { createDevice } from "@/app/actions"
import { useRouter } from "next/navigation"
import { useEffect, useRef } from "react"
import type { Location } from "@/types/location"
import { FieldError } from "./FieldError"
type AwaitedCreateDeviceResponse = Awaited<ReturnType<typeof createDevice>>
const initialState = {} as AwaitedCreateDeviceResponse

interface NewDeviceFormProps{
    locations: Pick<Location, "id" | "nombre_sede">[]
    onSuccess: () => void
}

export function NewDeviceForm({locations, onSuccess}: NewDeviceFormProps){
    const [state, formAction, pending] = useActionState(createDevice, initialState)
    const router = useRouter()
    const formRef = useRef<HTMLFormElement>(null)
    useEffect(()=>{
        if(state && "success" in state && state.success){
            formRef.current?.reset()
            router.refresh()
            onSuccess()
        }
    },[state, onSuccess, router])
    return(
        <form action={formAction} className="flex flex-col gap-4">
            <div>
                <label className="block text-sm font-medium mb-1 ">Sede (opcional)</label>
                <select name="location_id" className="w-full rounded-lg border border-input px-3 py-2.5 text-sm
              focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition">
                    <option value="">Selecciona una sede...</option>
                    {locations.map((l)=>(
                        <option key={l.id} value={l.id}>
                            {l.nombre_sede}
                        </option>
                    ))}
                </select>
                <FieldError state={state} field="location_id" />
            </div>
            <label className="block text-sm font-medium mb-1 ">Serial del dispositivo</label>
            <input type="text" name="serial" className="w-full rounded-lg border border-input px-3 py-2.5 text-sm
              focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition" />
            <FieldError state={state} field="serial" />
            <div>
                <label className="block text-sm font-medium mb-1 ">Fecha de asignación (solo si eliges la sede)</label>
                <input type="date" name="fecha_asignacion" className="w-full rounded-lg border border-input px-3 py-2.5 text-sm
                focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition" />
                <FieldError state={state} field="fecha_asignacion" />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1 ">Descripción</label>
                <input type="text" name="descripcion" className="w-full rounded-lg border border-input px-3 py-2.5 text-sm
              focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition" />
            </div>
            <FieldError state={state} field="descripcion" />
            <button type="submit" className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90 transition">
                {pending ? "Guardando..." : "Guardar"}
            </button>
        </form>
    )
}