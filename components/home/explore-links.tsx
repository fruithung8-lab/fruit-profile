import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Heart } from 'lucide-react'

export function ExploreLinks() {
  return (
    <section aria-label="探索教室" className="grid gap-4 md:grid-cols-2 md:gap-6">
      <Link
        href="/schedule"
        className="clay group flex flex-col gap-3 rounded-[1.75rem] p-6 transition-transform active:scale-[0.98] md:gap-4 md:rounded-[2rem] md:p-8 md:hover:-translate-y-1"
      >
        <span className="flex size-14 items-center justify-center rounded-2xl bg-primary">
          <Heart className="size-7 fill-heart text-heart" aria-hidden="true" />
        </span>
        <h2 className="font-heading text-2xl">每週課表</h2>
        <p className="leading-relaxed text-muted-foreground">
          星期一到星期日，早上、下午、晚上的課程一目了然。有愛心的時段就是開課囉！
        </p>
        <span className="mt-auto inline-flex items-center gap-1 font-semibold">
          查看課表
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>

      <Link
        href="/gallery"
        className="clay group flex flex-col gap-3 overflow-hidden rounded-[1.75rem] p-6 transition-transform active:scale-[0.98] md:gap-4 md:rounded-[2rem] md:p-8 md:hover:-translate-y-1"
      >
        <div className="flex gap-2">
          {['/gallery/strawberry-cake.png', '/gallery/bunny.png', '/gallery/cupcakes.png'].map((src) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={112}
              height={112}
              className="size-14 rounded-2xl object-cover"
            />
          ))}
        </div>
        <h2 className="font-heading text-2xl">作品集</h2>
        <p className="leading-relaxed text-muted-foreground">
          甜點、小動物、植物、吊飾⋯⋯學員們的黏土作品都在這面作品牆，用標籤快速找找看。
        </p>
        <span className="mt-auto inline-flex items-center gap-1 font-semibold">
          逛逛作品牆
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    </section>
  )
}
