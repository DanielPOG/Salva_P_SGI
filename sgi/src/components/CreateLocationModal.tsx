"use client"

import { Modal} from "@/components/Modal"
import { NewLocationForm } from "@/components/NewLocationForm" 
import { useModalForm } from "@/hooks/useModalForm"
import type { Company } from "@/types/company"

export function CreateLocationModal({companies}: {companies: Pick<Company, 'id' | 'nombre'>[]}) {
   
    const { isOpen, open, close, handleSuccess } = useModalForm()
    
    return(
        <>
            <button
            onClick={open}
            className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90 transition"
            >
            + Agregar Sede
            </button>

            <Modal isOpen={isOpen} onClose={close} title="Registrar Nueva Sede">
                <NewLocationForm companies={companies} onSuccess={handleSuccess} />
            </Modal>
        </>
    )
}