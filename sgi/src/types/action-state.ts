export type FieldErrors = {
    errors?: string[]
    properties?: Record<string, { errors: string[] } | undefined>
}

export type ActionState = {
    errors?: FieldErrors 
    message?: string
    success?: boolean
}