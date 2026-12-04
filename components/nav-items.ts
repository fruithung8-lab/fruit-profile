import { CalendarHeart, House, Images, type LucideIcon } from 'lucide-react'

export type NavItem = { href: string; label: string; icon: LucideIcon }

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: '首頁', icon: House },
  { href: '/schedule', label: '課表', icon: CalendarHeart },
  { href: '/gallery', label: '作品集', icon: Images },
]

export function isActivePath(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}
