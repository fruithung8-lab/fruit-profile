'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { NAV_ITEMS, isActivePath } from '@/components/nav-items'

export function MobileTabBar() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="主選單"
      className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <ul className="clay mx-auto grid max-w-sm grid-cols-3 gap-1 rounded-[1.75rem] p-1.5">
        {NAV_ITEMS.map((item) => {
          const active = isActivePath(pathname, item.href)
          const Icon = item.icon
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-0.5 rounded-[1.4rem] py-2 text-sm font-semibold transition-colors active:scale-95',
                  active ? 'bg-primary text-primary-foreground clay-pressed' : 'text-muted-foreground',
                )}
              >
                <Icon className="size-5" aria-hidden="true" strokeWidth={active ? 2.4 : 2} />
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
