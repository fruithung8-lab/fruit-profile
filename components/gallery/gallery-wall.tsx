'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Work } from '@/lib/data'
import { cn } from '@/lib/utils'
import { Lightbox } from './lightbox'

type GalleryWallProps = {
  works: Work[]
  tags: string[]
  pageSize: number
}

const BOUNCE_COOLDOWN_MS = 900

export function GalleryWall({ works, tags, pageSize }: GalleryWallProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [visibleCount, setVisibleCount] = useState(pageSize)

  const tagBarRef = useRef<HTMLDivElement>(null)
  const wallRef = useRef<HTMLDivElement>(null)
  const mascotRef = useRef<HTMLDivElement>(null)
  const loadMoreRef = useRef<HTMLDivElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const lastBounceRef = useRef(0)

  const filtered = useMemo(
    () => (activeTag ? works.filter((w) => w.tags.includes(activeTag)) : works),
    [works, activeTag],
  )
  const shown = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const pushedHistoryRef = useRef(false)

  const workUrl = (id: string) => `?work=${encodeURIComponent(id)}`

  const openWork = (index: number) => {
    setLightboxIndex(index)
    window.history.pushState(null, '', workUrl(filtered[index].id))
    pushedHistoryRef.current = true
  }

  const navigateWork = (index: number) => {
    setLightboxIndex(index)
    window.history.replaceState(null, '', workUrl(filtered[index].id))
  }

  const closeWork = () => {
    if (pushedHistoryRef.current) {
      pushedHistoryRef.current = false
      window.history.back()
      return
    }
    setLightboxIndex(null)
    window.history.replaceState(null, '', window.location.pathname)
  }

  // Lets the phone's back button close the lightbox, and opens a shared ?work= link directly.
  useEffect(() => {
    const syncFromUrl = () => {
      const id = new URLSearchParams(window.location.search).get('work')
      if (!id) {
        pushedHistoryRef.current = false
        setLightboxIndex(null)
      }
    }
    window.addEventListener('popstate', syncFromUrl)

    const initialId = new URLSearchParams(window.location.search).get('work')
    if (initialId) {
      const initialIndex = works.findIndex((w) => w.id === initialId)
      if (initialIndex >= 0) setLightboxIndex(initialIndex)
    }
    return () => window.removeEventListener('popstate', syncFromUrl)
  }, [works])

  const tagCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const w of works) for (const t of w.tags) counts.set(t, (counts.get(t) ?? 0) + 1)
    return counts
  }, [works])

  const bounce = useCallback(() => {
    if (document.querySelector('dialog[open]')) return
    const now = Date.now()
    if (now - lastBounceRef.current < BOUNCE_COOLDOWN_MS) return
    lastBounceRef.current = now
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    wallRef.current?.animate(
      [
        { transform: 'translateY(0)' },
        { transform: 'translateY(-30px)', offset: 0.28 },
        { transform: 'translateY(0)', offset: 0.52 },
        { transform: 'translateY(-11px)', offset: 0.7 },
        { transform: 'translateY(0)', offset: 0.86 },
        { transform: 'translateY(-3px)', offset: 0.93 },
        { transform: 'translateY(0)' },
      ],
      { duration: 900, easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)' },
    )
    mascotRef.current?.animate(
      [
        { transform: 'scale(1, 1)' },
        { transform: 'scale(1.18, 0.82)', offset: 0.3 },
        { transform: 'scale(0.9, 1.1) translateY(-14px)', offset: 0.55 },
        { transform: 'scale(1.04, 0.96)', offset: 0.8 },
        { transform: 'scale(1, 1)' },
      ],
      { duration: 900, easing: 'ease-out' },
    )
  }, [])

  // Infinite scroll: load the next page whenever the sentinel nears the viewport.
  // Re-observing after each load re-fires the callback if the sentinel is still visible.
  useEffect(() => {
    const el = loadMoreRef.current
    if (!hasMore || !el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisibleCount((c) => c + pageSize)
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasMore, visibleCount, pageSize])

  // Bounce when the end of the wall scrolls into view, and again on every
  // further scroll attempt (wheel / touch) while already at the bottom.
  useEffect(() => {
    const el = endRef.current
    if (hasMore || !el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && window.scrollY > 0) bounce()
      },
      { threshold: 0.6 },
    )
    observer.observe(el)

    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 0 && atBottom()) bounce()
    }
    let touchStartY = 0
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0
    }
    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY ?? 0
      if (touchStartY - y > 12 && atBottom()) bounce()
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [hasMore, bounce])

  const selectTag = (tag: string | null, button: HTMLButtonElement) => {
    setActiveTag(tag)
    button.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    setVisibleCount(pageSize)
    const bar = tagBarRef.current
    if (bar && bar.getBoundingClientRect().top <= 0) {
      const wallTop = (wallRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY
      window.scrollTo({ top: wallTop - bar.offsetHeight - 16, behavior: 'smooth' })
    }
  }

  const options: { value: string | null; label: string; count: number }[] = [
    { value: null, label: '全部', count: works.length },
    ...tags.map((t) => ({ value: t, label: t, count: tagCounts.get(t) ?? 0 })),
  ]

  return (
    <div className="flex flex-col gap-3 md:gap-6">
      <div
        ref={tagBarRef}
        className="sticky top-0 z-30 -mx-4 bg-background/85 py-2.5 backdrop-blur-md md:-mx-8 md:px-8 md:py-3"
      >
        <div
          role="toolbar"
          aria-label="依標籤篩選作品"
          className="flex snap-x gap-2 overflow-x-auto scroll-px-4 px-4 py-1.5 [scrollbar-width:none] md:clay md:justify-center md:rounded-full md:p-1.5 [&::-webkit-scrollbar]:hidden"
        >
          {options.map((opt) => {
            const active = opt.value === activeTag
            return (
              <button
                key={opt.label}
                type="button"
                aria-pressed={active}
                onClick={(e) => selectTag(opt.value, e.currentTarget)}
                className={cn(
                  'flex shrink-0 snap-start items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors active:scale-95 md:py-2',
                  active
                    ? 'bg-primary text-primary-foreground clay-pressed'
                    : 'clay md:bg-transparent md:shadow-none md:hover:bg-muted',
                )}
              >
                {opt.label}
                <span
                  className={cn(
                    'rounded-full px-1.5 text-xs tabular-nums',
                    active ? 'bg-card/70' : 'bg-muted text-muted-foreground',
                  )}
                >
                  {opt.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {activeTag ? `${activeTag}：共 ${filtered.length} 件作品` : `全部：共 ${filtered.length} 件作品`}
      </p>

      <div ref={wallRef} className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
        {shown.map((work, i) => (
          <figure
            key={work.id}
            className="clay animate-pop-in mb-3 break-inside-avoid overflow-hidden rounded-[1.25rem] p-1.5 md:mb-4 md:rounded-[1.5rem] md:p-2"
            style={{ animationDelay: `${(i % pageSize) * 60}ms` }}
          >
            <button
              type="button"
              onClick={() => openWork(i)}
              aria-label={`放大查看「${work.title}」`}
              className="block w-full cursor-zoom-in overflow-hidden rounded-[0.95rem] transition-transform active:scale-[0.97] md:rounded-[1.1rem]"
            >
              <Image
                src={work.src}
                alt={work.title}
                width={work.width}
                height={work.height}
                loading={i < 4 ? 'eager' : 'lazy'}
                sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"
                className="h-auto w-full bg-muted transition-transform duration-300 md:hover:scale-105"
              />
            </button>
            <figcaption className="flex flex-col gap-1.5 px-1.5 pt-2.5 pb-1.5 md:gap-2 md:px-2 md:pt-3 md:pb-2">
              <span className="text-sm font-semibold leading-snug text-pretty md:text-base">
                {work.title}
              </span>
              <span className="flex flex-wrap gap-1">
                {work.tags.map((tag) => (
                  <span
                    key={tag}
                    className={cn(
                      'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                      tag === activeTag ? 'bg-primary text-primary-foreground' : 'bg-muted',
                    )}
                  >
                    #{tag}
                  </span>
                ))}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {hasMore ? (
        <div ref={loadMoreRef} className="flex justify-center py-6 text-sm text-muted-foreground">
          捏捏中⋯
        </div>
      ) : (
        <div ref={endRef} className="flex flex-col items-center gap-3 pt-6 pb-10 text-center">
          <div ref={mascotRef} className="clay size-20 origin-bottom overflow-hidden rounded-full p-1">
            <Image
              src="/images/teacher.jpg"
              alt=""
              width={160}
              height={160}
              className="size-full rounded-full object-cover"
            />
          </div>
          <p className="font-heading text-xl">到底囉！</p>
          <p className="text-sm text-muted-foreground">
            {filtered.length > 0
              ? `共 ${filtered.length} 件作品，下次上課再一起捏新的吧`
              : '這個標籤還沒有作品喔'}
          </p>
        </div>
      )}

      <Lightbox
        works={filtered}
        index={lightboxIndex}
        onClose={closeWork}
        onNavigate={navigateWork}
      />
    </div>
  )
}
