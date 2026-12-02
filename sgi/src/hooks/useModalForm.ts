import { useState } from "react"
import { useRouter } from "next/navigation"

export function useModalForm(){
    const [isOpen, setIsOpen]  = useState(false)
    const router = useRouter()

    const open = () => setIsOpen(true)
    const close = () => setIsOpen(false)
    const handleSuccess = ()=>{
        setIsOpen(false)
        router.refresh()
    }

    return {isOpen, open, close, handleSuccess}
}