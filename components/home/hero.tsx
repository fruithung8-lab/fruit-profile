import Image from 'next/image'
import Link from 'next/link'
import { CalendarHeart, Images } from 'lucide-react'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="flex flex-col items-center gap-6 md:gap-8">
      <h1 id="hero-title" className="sr-only">
        果子黏土教室
      </h1>
      <div className="clay w-full rounded-[1.75rem] p-1.5 md:rounded-[2.5rem] md:p-3">
        <Image
          src="/images/hero.webp"
          alt="果子黏土教室主視覺：彩色黏土字的教室名稱，戴眼鏡的捲髮果子老師托著臉微笑，旁邊有黏土小兔子、星星、蛋糕和彩虹"
          width={1536}
          height={1024}
          priority
          sizes="(min-width: 1152px) 1120px, 100vw"
          className="h-auto w-full rounded-[1.4rem] md:rounded-[2rem]"
        />
      </div>

      <div className="flex w-full flex-col items-center gap-4 text-center md:gap-5">
        <p className="font-heading text-[1.75rem] leading-snug text-balance sm:text-4xl md:text-5xl">
          用雙手，捏出可愛的小世界
        </p>
        <p className="max-w-xl leading-relaxed text-pretty text-muted-foreground">
          軟軟的黏土、繽紛的顏色，跟著果子老師一步一步捏出甜點、小動物和好多好多可愛的東西。大朋友、小朋友都歡迎！
        </p>
        <div className="grid w-full grid-cols-2 gap-3 pt-1 sm:flex sm:w-auto sm:justify-center">
          <Link
            href="/schedule"
            className="clay inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-transform active:translate-y-0.5 md:hover:-translate-y-0.5"
          >
            <CalendarHeart className="size-5" aria-hidden="true" />
            看看課表
          </Link>
          <Link
            href="/gallery"
            className="clay inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-transform active:translate-y-0.5 md:hover:-translate-y-0.5"
          >
            <Images className="size-5" aria-hidden="true" />
            逛作品集
          </Link>
        </div>
      </div>
    </section>
  )
}
