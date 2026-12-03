"use client"

import { Modal } from "@/components/Modal"
import { NewDeviceForm } from "@/components/NewDeviceForm"
import { useModalForm } from "@/hooks/useModalForm"

import type { Location } from "@/types/location"
export function CreateDeviceModal({locations}: {locations: Pick<Location, "id" | "nombre_sede">[]}) {
    const { isOpen, open, close, handleSuccess } = useModalForm()
    return(
        <>
            <button
                onClick={open}
                className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90 transition"
            >
                + Agregar Dispositivo
            </button>

            <Modal isOpen={isOpen} onClose={close} title="Registrar Nuevo Dispositivo">
                <NewDeviceForm locations={locations} onSuccess={handleSuccess} />
            </Modal>
        </>
    )
}