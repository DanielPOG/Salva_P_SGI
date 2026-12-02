import "server-only"
import type { DeviceWithLocation } from "@/types/device"
export interface DeviceDTO{
    id: string
    serial: string
    sedeNombre: string | null
    fechaAsignacion: string | null
    descripcion: string | null
}

export function toDeviceDTO(row: DeviceWithLocation ): DeviceDTO{
    return {
        id: String(row.id),
        serial: row.serial,
        sedeNombre: row.locations?.nombre_sede ?? null,
        fechaAsignacion: row.fecha_asignacion, 
        descripcion: row.descripcion,

    }
}

export function toDeviceDTOList(rows: DeviceWithLocation[]): DeviceDTO[]{
    return rows.map(toDeviceDTO)
}