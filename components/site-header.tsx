'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { NAV_ITEMS, isActivePath } from '@/components/nav-items'

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-center gap-4 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-1 md:justify-between md:px-8 md:pt-5 md:pb-2">
      <Link
        href="/"
        className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 md:gap-3"
      >
        <span className="clay relative size-10 overflow-hidden rounded-full p-0.5 md:size-12">
          <Image
            src="/images/teacher.jpg"
            alt=""
            width={96}
            height={96}
            className="size-full rounded-full object-cover"
            priority
          />
        </span>
        <span className="font-heading text-lg tracking-wide md:text-xl">果子黏土教室</span>
      </Link>

      <nav aria-label="主選單" className="hidden md:block">
        <ul className="clay flex items-center gap-1 rounded-full p-1.5">
          {NAV_ITEMS.map((item) => {
            const active = isActivePath(pathname, item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'block rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                    active ? 'bg-primary text-primary-foreground clay-pressed' : 'hover:bg-muted',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
