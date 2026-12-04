import type { Metadata } from 'next'
import { Heart } from 'lucide-react'
import { getSchedule } from '@/lib/data'
import { ScheduleTable } from '@/components/schedule/schedule-table'

export const metadata: Metadata = {
  title: '課表',
  description: '果子黏土教室每週課表：星期一到星期日，早上、下午、晚上的開課時段。',
}

export default function SchedulePage() {
  const schedule = getSchedule()

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pt-4 pb-4 md:gap-8 md:px-8 md:pt-6 md:pb-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="font-heading text-3xl text-balance md:text-5xl">{schedule.title}</h1>
        {schedule.note && (
          <p className="max-w-xl leading-relaxed text-pretty text-muted-foreground">{schedule.note}</p>
        )}
        <p className="clay inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold">
          <Heart className="size-4 fill-heart text-heart" aria-hidden="true" />
          = 已開課
        </p>
      </div>

      <ScheduleTable schedule={schedule} />
    </main>
  )
}
