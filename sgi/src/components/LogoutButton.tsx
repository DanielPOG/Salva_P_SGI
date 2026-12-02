'use client'

import { signOut } from '../app/actions'

export function LogoutButton() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="text-sm text-red-600 hover:underline"
      >
        Cerrar sesión
      </button>
    </form>
  )
}