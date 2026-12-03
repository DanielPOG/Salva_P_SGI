'use client'

import { signOut } from '../app/actions'

export function LogoutButton() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-destructive transition-colors hover:bg-destructive-soft"
      >
        Cerrar sesión
      </button>
    </form>
  )
}