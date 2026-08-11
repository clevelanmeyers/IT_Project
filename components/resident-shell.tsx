'use client'

import {
  Bell,
  Flag,
  Home,
  MapPin,
  ShieldCheck,
  Siren,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/map', label: 'Map', icon: MapPin },
  { href: '/report', label: 'Report', icon: Flag },
  { href: '/patrol', label: 'Patrol', icon: ShieldCheck },
  { href: '/alerts', label: 'Alerts', icon: Bell },
]

export function ResidentShell({
  children,
  title,
  subtitle,
}: {
  children: ReactNode
  title: string
  subtitle?: string
}) {
  const pathname = usePathname()

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Siren className="size-5" />
            </span>
            <div>
              <h1 className="font-heading text-xl font-extrabold leading-none">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
              ) : null}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              render={<Link href="/admin" />}
              variant="ghost"
              className="hidden h-11 rounded-full px-4 text-base font-semibold sm:inline-flex"
            >
              Dispatch
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 px-5 pb-32 pt-5">{children}</main>

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-2xl border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
      >
        <ul className="flex items-stretch justify-between px-2 py-1.5">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href
            return (
              <li key={href} className="flex-1">
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-xs font-semibold transition-colors',
                    active
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                >
                  <Icon className="size-6" strokeWidth={active ? 2.4 : 2} />
                  <span>{label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
