'use client'

import { ReactNode, useEffect, useId, useRef } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId= useId()
  
  useEffect(()=>{
    const dialog = dialogRef.current
    if(!dialog) return 
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])
  return (
     <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
      className="m-auto w-full max-w-md max-h-[90vh] overflow-y-auto rounded-lg bg-white p-0 shadow-xl backdrop:bg-black/50"
    >
      {isOpen && (
        <div className="p-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between mb-4 border-b pb-2">
            <h2 id={titleId} className="text-xl font-bold text-foreground">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="text-muted-foreground hover:text-foreground text-2xl font-semibold p-1"
            >
              &times;
            </button>
          </div>
          <div>{children}</div>
        </div>
      )}
    </dialog>
  )
}