"use server"

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { createClient  } from '@/lib/supabase/server'
import { redirect } from "next/navigation"
import { verifyAdminSession } from '@/lib/dal'
import { ActionState } from '@/types/action-state'
import { todayISODate } from "@/lib/utils"
// Schemas
const companySchema = z.object({
  nombre: z.string().min(1, 'El nombre es obligatorio'),
  NIT: z.string().min(1, 'El NIT es obligatorio'),
})

const companyUpdateSchema = z.object({
    nombre: z.string().min(1, 'El nombre es obligatorio'),
})

const locationSchema = z.object({
  company_id: z.string()
  .min(1, 'Debes seleccionar una compañía válida')
  .transform((val) => Number(val)),
  nombre_sede: z.string().min(1, 'El nombre de sede es obligatorio'),
  ciudad: z.string().min(1, 'La ciudad es obligatoria'),
  direccion: z.string().min(1, 'La dirección es obligatoria'),
  estado: z.string()
    .transform((val) => val === 'true'),
})

const deviceSchema = z.object({
    serial: z.string().min(1, 'El serial es obligatorio'),
    location_id: z.string().regex(/^\d+$/, 'Sede inválida').nullable()
    .transform((v) => (v ? Number(v): null)),
    fecha_asignacion: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Fecha inválida').nullable(),
    descripcion: z.string().optional(),
})
const deviceAssignmentSchema = z.object({
    serial: z.string().min(1, 'El serial es obligatorio'),
    location_id: z.string().transform((val)=>Number(val)),
})
// Actions

export async function createCompany(prevState: ActionState , formData: FormData): Promise<ActionState>{
    await verifyAdminSession()
    const supabase = await createClient()
    // validar esquema
    const validated = companySchema.safeParse({
        nombre: formData.get("nombre"),
        NIT: formData.get("NIT")
    })

    if (!validated.success){
       return { errors: z.treeifyError(validated.error) }
    }
    const {error} = await supabase.from("companies").insert(validated.data)
    if(error) return {message: error.message}
    revalidatePath("/companies")
    return {success: true}
}   
export async function updateCompany(companyId: string, prevState: ActionState, formData: FormData): Promise<ActionState>{
    await verifyAdminSession()
    const id = Number(companyId)
    if (!Number.isInteger(id)) return { message: "Compañía inválida" }
    const supabase = await createClient()
    const validated = companyUpdateSchema.safeParse({
        nombre: formData.get("nombre"),
    })
    if(!validated.success){
        return {errors: z.treeifyError(validated.error)}
    }
    const {error} = await supabase.from("companies").update(validated.data).eq("id", id)
    if(error) return {message: error.message}
    revalidatePath("/companies")
    return {success: true}
}   
export async function createLocation(prevState: ActionState, formData: FormData): Promise<ActionState>{
    await verifyAdminSession()
    const supabase = await createClient()
    const validated = locationSchema.safeParse({
        company_id: formData.get('company_id'),
        nombre_sede: formData.get('nombre_sede'),
        ciudad: formData.get('ciudad'),
        direccion: formData.get('direccion'),
        estado: formData.get('estado'),
    })
    if(!validated.success){
        return {errors: z.treeifyError(validated.error)}
    }
    const {error} = await supabase.from("locations").insert(validated.data)
    if(error) return {message: error.message}
    revalidatePath("/sedes")
    return {success: true}
}

export async function deleteLocation(id:string){
    await verifyAdminSession()
    const locationId = Number(id)
    if(!Number.isInteger(locationId)) throw new Error("Sede invalida")
    const supabase = await createClient()
    const { error } = await supabase.from("locations").delete().eq("id",locationId)
    if (error){
        throw new Error("No se pudo eliminar la sede")
    }
    revalidatePath("/sedes")
}

export async function createDevice(prevState: ActionState, formData: FormData): Promise<ActionState>{
    await verifyAdminSession()
    const supabase = await createClient()
    const locationInput= formData.get("location_id")
    const fechaInput= formData.get("fecha_asignacion")
    const hasLocation = typeof locationInput === "string" && locationInput !== ""
    
    let fechaFinal: string | null  = null
    if(hasLocation){
        fechaFinal = typeof fechaInput === "string" && fechaInput !== ""
        ? fechaInput
        : todayISODate()
    } 
    const hasFecha = typeof fechaInput === "string" && fechaInput !== ""
    if(!hasLocation && hasFecha){
        return{
            errors:{
                properties:{
                    fecha_asignacion:{errors:["Seleccione una sede para usar fecha de asignacion"]},
                },
            },
        }
    }
    const validated = deviceSchema.safeParse({
        serial: formData.get("serial"),
        location_id: hasLocation ? locationInput : null,
        fecha_asignacion: fechaFinal,
        descripcion: formData.get("descripcion")
    })
    if (!validated.success){
        return {errors: z.treeifyError(validated.error)}
    }
    const {error} = await supabase.from("devices").insert(validated.data)
    if(error) return {message: error.message}
    revalidatePath("/devices")
    return {success: true}
}
export async function assignDeviceToLocation(prevState: ActionState, formData: FormData): Promise<ActionState>{
    await verifyAdminSession()
    const supabase = await createClient()
    const validated = deviceAssignmentSchema.safeParse({
        serial: formData.get("serial"),
        location_id: formData.get("location_id")
    })
    if(!validated.success){
        console.log("erro",JSON.stringify(validated.error.format(), null, 2))
        return {errors: z.treeifyError(validated.error)}
    }
    const {error} = await supabase.from("devices").update({location_id: validated.data.location_id, fecha_asignacion: todayISODate()}).eq("serial", validated.data.serial)
    if(error) return {message: error.message}
    revalidatePath("/devices")
    return {success: true}
}



// schema sesion
const loginSchema= z.object({
    email: z.email().min(1, "El correo es obligatorio"),
    password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres")
})
 type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string }

function safeNext(next: string | null): string {
    if(next && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\')){
        return next 

    }
    return '/'
}
  
export async function signIn(
  prevState: ActionResult<void> | null,
  formData: FormData
): Promise<ActionResult<void>> {
  const rawData = {
    email: formData.get('email'),
    password: formData.get('password'),
  }
  const next = formData.get('next') as string | null

  const parsed = loginSchema.safeParse(rawData)
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword(parsed.data)

  if (error) {
    return { success: false, error: 'Credenciales inválidas' }
  }

  const { data: claims } = await supabase.auth.getClaims()
  if (claims?.claims.app_metadata?.role !== 'admin') {
    await supabase.auth.signOut()
    return { success: false, error: 'No tienes permisos de administrador' }
  }

  redirect(safeNext(next))
}

export async function signOut(): Promise<never> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}