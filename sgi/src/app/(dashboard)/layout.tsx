import SideNav from "@/components/SideNav"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
        <aside className="w-full flex-none bg-gray-100 md:w-64">
          <section>
            <SideNav />
          </section>
        </aside>
        <main className="grow bg-sky-50 p-6 md:overflow-y-auto md:p-12">
          {children}
        </main>
    </>
  )
}