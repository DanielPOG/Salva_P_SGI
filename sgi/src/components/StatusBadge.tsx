export function StatusBadge({ active }: { active: boolean }) {
  return active ? (
    <span className="rounded-full bg-success-soft px-3 py-1 text-caption font-medium text-success">
      Activo
    </span>
  ) : (
    <span className="rounded-full bg-destructive-soft px-3 py-1 text-caption font-medium text-destructive">
      Inactivo
    </span>
  )
}