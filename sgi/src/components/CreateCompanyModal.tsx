'use client' 

import { Modal } from '@/components/modal'
import { NewCompanyForm } from "@/components/NewCompanyForm" 
import { useModalForm } from "@/hooks/useModalForm"


export function CreateCompanyModal() {
  const { isOpen, open, close, handleSuccess } = useModalForm()
  return (
    <>
      <button
        onClick={open}
        className="bg-sky-300 text-black px-4 py-2 rounded hover:bg-sky-400 transition mb-6"
      >
        + Agregar Compañía
      </button>

      <Modal isOpen={isOpen} onClose={close} title="Registrar Nueva Compañía">
        <NewCompanyForm mode="create" onSuccess={handleSuccess} />
      </Modal>
    </>
  )
}