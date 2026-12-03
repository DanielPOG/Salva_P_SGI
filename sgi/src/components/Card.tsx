export function Card({number,sedes,subtitle, icon, children}: {number: string, sedes: string, subtitle: string, icon: React.ReactNode, children: React.ReactNode}){
    return(
        <div className="w-full rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                    {icon}
                </div>
                <div className="flex flex-col">
                    <h3 className="text-2xl font-semibold text-foreground">{number}</h3>
                    <div className="text-caption text-muted-foreground">{children}</div>
                    <p className="text-caption text-muted-foreground">{sedes}, {subtitle}</p>
                </div>
            </div>
        </div>
    )
}
