'use client'

import Link from 'next/link';
import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';

import { usePathname } from 'next/navigation';
const links = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Compañias', href: '/companies', icon: UserGroupIcon },
  { name: 'Sedes', href: '/sedes', icon: DocumentDuplicateIcon },
  { name: 'Dispositivos', href: '/devices', icon: PhoneIcon },
];

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        const active = pathname === link.href;
        return (
          <Link
            key={link.name}
            href={link.href}
            aria-current={active ? 'page' : undefined}
            className={`flex h-12 grow items-center justify-center gap-2 rounded-lg p-3 text-sm font-medium transition-colors md:flex-none md:justify-start md:p-2 md:px-3 ${
              active
                ? 'bg-accent text-primary'
                : 'text-foreground/80 hover:bg-accent/60 hover:text-primary'
            }`}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
            
          </Link>
        );   
      })}
    </>
  );
}