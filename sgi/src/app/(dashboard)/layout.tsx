import SideNav from "@/components/SideNav"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
        <aside className="w-full flex-none border-b border-sidebar-border bg-sidebar md:w-64 md:border-b-0 md:border-r">
          <section>
            <SideNav />
          </section>
        </aside>
        <main className="grow bg-surface p-6 md:overflow-y-auto md:p-12">
          {children}
        </main>
    </>
  )
}