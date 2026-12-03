'use client'

import { useActionState } from 'react'
import { signIn } from '../app/actions'

export function LoginForm({next}: { next:string }) {
  const [state, formAction, isPending] = useActionState(signIn, null)

  return (
    <form action={formAction} className="w-full max-w-sm space-y-4">
      {/* Preserva a dónde quería ir el usuario antes de que el proxy lo mandara a /login */}
      <input type="hidden" name="next" value={next} />

      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Correo
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>

      {state && !state.success && (
        <p className="text-sm text-destructive" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded bg-primary py-2 text-white disabled:opacity-50"
      >
        {isPending ? 'Ingresando...' : 'Ingresar'}
      </button>
    </form>
  )
}