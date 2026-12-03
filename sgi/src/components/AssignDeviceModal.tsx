"use client"

import { useState } from "react"
import { Modal } from "@/components/Modal"
import { useRouter } from "next/navigation"
import type { Location } from "@/types/location"
import type { Device } from "@/types/device"
import { AssignDeviceForm } from "@/components/AssignDeviceForm"
export function AssignDeviceModal({locations, devicesUnassigned}: {locations: Pick<Location, "id" | "nombre_sede">[]; devicesUnassigned: Pick<Device, "id" | "serial">[]}) {
    const [isOpen, setIsOpen] = useState(false)
    const router = useRouter()
    const handleSuccess = ()=>{
        setIsOpen(false)
        router.refresh()
    }
    return(
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90 transition"
            >
                Asignar Dispositivo
            </button>

            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Asignar Nuevo Dispositivo">
                <AssignDeviceForm locations={locations} devicesUnassigned={devicesUnassigned} onSuccess={handleSuccess} />
            </Modal>
        </>
    )
}