'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type TouchEvent } from 'react'
import type { Work } from '@/lib/data'

type LightboxProps = {
  works: Work[]
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

const SWIPE_THRESHOLD_PX = 50

export function Lightbox({ works, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)

  const work = index === null ? undefined : works[index]
  const isOpen = work !== undefined
  const total = works.length
  const canNavigate = total > 1

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [isOpen])

  const go = (delta: number) => {
    if (index === null || !canNavigate) return
    onNavigate((index + delta + total) % total)
  }

  const closeOnBackdrop = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0]
    touchStartRef.current = t ? { x: t.clientX, y: t.clientY } : null
  }

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStartRef.current
    const t = e.changedTouches[0]
    touchStartRef.current = null
    if (!start || !t) return
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={work ? `${work.title}大圖` : '作品大圖'}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onKeyDown={onKeyDown}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-foreground backdrop:bg-foreground/85 backdrop:backdrop-blur-sm"
    >
      {work && index !== null && (
        <div className="flex h-full flex-col" onClick={closeOnBackdrop}>
          <div
            className="flex items-center justify-between gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-3"
            onClick={closeOnBackdrop}
          >
            <span className="clay rounded-full px-3.5 py-1.5 text-sm font-semibold tabular-nums">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="關閉大圖"
              className="clay grid size-12 place-items-center rounded-full transition-transform active:scale-90"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex min-h-0 flex-1 items-center justify-center px-4"
            onClick={closeOnBackdrop}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <Image
              key={work.id}
              src={work.src}
              alt={work.title}
              width={work.width}
              height={work.height}
              sizes="(min-width: 768px) 80vw, 100vw"
              className="animate-pop-in h-auto max-h-full w-auto max-w-full rounded-[1.5rem] border-4 border-card bg-muted object-contain md:border-8"
            />
          </div>

          <div
            className="mx-auto flex w-full max-w-2xl items-center gap-3 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
            onClick={closeOnBackdrop}
          >
            {canNavigate && (
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="上一件作品"
                className="clay grid size-12 shrink-0 place-items-center rounded-full transition-transform active:scale-90"
              >
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
            )}
            <div className="clay flex min-w-0 flex-1 flex-col gap-1.5 rounded-[1.25rem] px-4 py-3">
              <p className="truncate font-semibold leading-snug">{work.title}</p>
              <p className="flex flex-wrap gap-1">
                {work.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold">
                    #{tag}
                  </span>
                ))}
              </p>
            </div>
            {canNavigate && (
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="下一件作品"
                className="clay grid size-12 shrink-0 place-items-center rounded-full transition-transform active:scale-90"
              >
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
