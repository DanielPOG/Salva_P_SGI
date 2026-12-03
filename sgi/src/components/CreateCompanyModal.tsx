'use client' 

import { Modal } from '@/components/Modal'
import { NewCompanyForm } from "@/components/NewCompanyForm" 
import { useModalForm } from "@/hooks/useModalForm"


export function CreateCompanyModal() {
  const { isOpen, open, close, handleSuccess } = useModalForm()
  return (
    <>
      <button
        onClick={open}
        className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90 transition"
      >
        + Agregar Compañía
      </button>

      <Modal isOpen={isOpen} onClose={close} title="Registrar Nueva Compañía">
        <NewCompanyForm mode="create" onSuccess={handleSuccess} />
      </Modal>
    </>
  )
}