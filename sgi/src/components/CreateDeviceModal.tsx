"use client"

import { Modal } from "@/components/modal"
import { NewDeviceForm } from "@/components/NewDeviceForm"
import { useModalForm } from "@/hooks/useModalForm"

import type { Location } from "@/types/location"
export function CreateDeviceModal({locations}: {locations: Pick<Location, "id" | "nombre_sede">[]}) {
    const { isOpen, open, close, handleSuccess } = useModalForm()
    return(
        <>
            <button
                onClick={open}
                className="bg-sky-300 text-black px-4 py-2 rounded hover:bg-sky-400 transition mb-6"
            >
                + Agregar Dispositivo
            </button>

            <Modal isOpen={isOpen} onClose={close} title="Registrar Nuevo Dispositivo">
                <NewDeviceForm locations={locations} onSuccess={handleSuccess} />
            </Modal>
        </>
    )
}