import Link from 'next/link'
import Image from 'next/image'
import NavLinks from '@/components/nav-links'
import { LogoutButton } from './logout-button'
export default function SideNav(){
    return(
        <div className="flex h-full flex-col px-3 py-4 md:px-2">
            <Link 
                className="mb-2 flex h-20 items-center justify-center rounded-md bg-sky-300  md:h-40 "
                href="/">
                <div className="md:w-full"> 
                    <Image 
                    src="/logo_salva.webp" 
                    width={200} height={50} className="w-auto h-auto" loading="eager" alt="Logo Salva" />
                </div>
            </Link>
            <div className="flex  grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2 ">
                <NavLinks />
                <LogoutButton />
                <div className="hidden h-auto w-full grow rounded-md bg-gray-700 md:block"></div>
            </div>
        </div>
    )
}