import type { ReactNode } from "react"

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children?: ReactNode
}) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">{title}</h1>
        <p className="mt-1 text-caption text-muted-foreground">{subtitle}</p>
      </div>
      {children}
    </div>
  )
}