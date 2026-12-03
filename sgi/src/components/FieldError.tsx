import type { ActionState } from "@/types/action-state"

export function FieldError({ state, field}: { state: ActionState; field: string }){
    const message= state.errors?.properties?.[field]?.errors[0]
    if(!message) return null
    return <p className="text-destructive text-sm mt-1">{message}</p>
}