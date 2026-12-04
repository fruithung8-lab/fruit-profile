import { Heart } from 'lucide-react'
import type { ClassInfo, ScheduleData } from '@/lib/data'
import { cn } from '@/lib/utils'

function SlotCell({ info }: { info?: ClassInfo }) {
  if (!info?.hasClass) {
    return (
      <span className="flex h-full min-h-20 items-center justify-center text-2xl leading-none text-border">
        <span aria-hidden="true">·</span>
        <span className="sr-only">無課程</span>
      </span>
    )
  }

  return (
    <span className="flex h-full min-h-20 flex-col items-center justify-center gap-1.5 rounded-2xl bg-primary/45 px-2 py-3 text-center">
      <Heart className="size-7 fill-heart text-heart drop-shadow-sm" aria-hidden="true" />
      <span className="text-sm font-semibold leading-snug text-balance">
        {info.title ?? '已開課'}
      </span>
      {!info.title && <span className="sr-only">已開課</span>}
    </span>
  )
}

function DayJumpBar({ schedule }: { schedule: ScheduleData }) {
  const { days, timeSlots, classes } = schedule
  return (
    <nav
      aria-label="跳到某一天"
      className="sticky top-0 z-30 -mx-4 bg-background/85 px-4 py-2.5 backdrop-blur-md lg:hidden"
    >
      <ul className="grid grid-cols-7 gap-1.5">
        {days.map((day) => {
          const count = timeSlots.filter((s) => classes[day.id]?.[s.id]?.hasClass).length
          return (
            <li key={day.id}>
              <a
                href={`#day-${day.id}`}
                className="clay flex flex-col items-center gap-0.5 rounded-2xl py-2 font-heading text-base leading-none active:scale-95"
              >
                {day.label.replace('星期', '')}
                <span className="flex h-2 items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: count }).map((_, i) => (
                    <span key={i} className="size-1.5 rounded-full bg-heart" />
                  ))}
                </span>
                <span className="sr-only">{`${day.label}，${count} 個時段`}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function DayCards({ schedule }: { schedule: ScheduleData }) {
  const { days, timeSlots, classes } = schedule
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:hidden">
      {days.map((day) => {
        const dayClasses = classes[day.id]
        const count = timeSlots.filter((s) => dayClasses?.[s.id]?.hasClass).length
        return (
          <li
            key={day.id}
            id={`day-${day.id}`}
            className="clay flex scroll-mt-24 flex-col gap-3 rounded-[1.75rem] p-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="rounded-full bg-accent px-4 py-1 font-heading text-lg text-accent-foreground">
                {day.label}
              </h2>
              <span className="text-sm text-muted-foreground">
                {count > 0 ? `${count} 個時段` : '休息日'}
              </span>
            </div>
            <ul className="flex flex-col gap-2">
              {timeSlots.map((slot) => {
                const info = dayClasses?.[slot.id]
                const open = Boolean(info?.hasClass)
                return (
                  <li
                    key={slot.id}
                    className={cn(
                      'flex min-h-16 items-center gap-3 rounded-2xl px-3 py-2.5',
                      open ? 'bg-primary/40' : 'bg-muted',
                    )}
                  >
                    <span className="flex w-20 shrink-0 flex-col">
                      <span className="font-heading text-lg leading-tight">{slot.label}</span>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {slot.start}–{slot.end}
                      </span>
                    </span>
                    {open ? (
                      <span className="flex min-w-0 flex-1 items-center gap-2">
                        <Heart
                          className="size-6 shrink-0 fill-heart text-heart drop-shadow-sm"
                          aria-hidden="true"
                        />
                        <span className="font-semibold leading-snug text-pretty">
                          {info?.title ?? '已開課'}
                        </span>
                      </span>
                    ) : (
                      <span className="flex-1 text-sm text-muted-foreground">沒有課程</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </li>
        )
      })}
    </ul>
  )
}

function WeekTable({ schedule }: { schedule: ScheduleData }) {
  const { days, timeSlots, classes } = schedule
  return (
    <div className="clay hidden overflow-hidden rounded-[2rem] p-3 lg:block">
      <table className="w-full table-fixed border-separate border-spacing-2">
        <caption className="sr-only">每週課表，有愛心的時段代表已開課</caption>
        <thead>
          <tr>
            <th scope="col" className="w-28">
              <span className="sr-only">時段</span>
            </th>
            {days.map((day) => (
              <th
                key={day.id}
                scope="col"
                className="rounded-2xl bg-accent px-2 py-3 font-heading text-lg font-normal text-accent-foreground"
              >
                {day.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map((slot) => (
            <tr key={slot.id}>
              <th scope="row" className="rounded-2xl bg-muted px-2 py-3 text-center font-normal">
                <span className="block font-heading text-xl">{slot.label}</span>
                <span className="block text-xs text-muted-foreground tabular-nums">
                  {slot.start}–{slot.end}
                </span>
              </th>
              {days.map((day) => (
                <td key={day.id} className="rounded-2xl bg-background/40 p-1 align-middle">
                  <SlotCell info={classes[day.id]?.[slot.id]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ScheduleTable({ schedule }: { schedule: ScheduleData }) {
  return (
    <div className="flex flex-col gap-3">
      <DayJumpBar schedule={schedule} />
      <DayCards schedule={schedule} />
      <WeekTable schedule={schedule} />
    </div>
  )
}
