import { LoginForm } from "@/components/LoginForm";

export default async function Login({ searchParams,}: { searchParams: Promise<{ next?: string  | string[]}>}) {
    const { next } = await searchParams
    const nextPath = typeof next === "string"  ? next : ""
    
    
    return (
        <main className="fixed inset-0 flex items-center justify-center bg-white px-6 py-12">
            <div className="w-full max-w-md rounded-2xl border border-purple-400 bg-white p-8 shadow-sm">
                <h1 className="mb-6 text-2xl font-bold text-slate-900">Iniciar Sesión</h1>
                <LoginForm next={nextPath}/>
            </div>
        </main>
    )
}