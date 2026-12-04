import Image from 'next/image'

const HIGHLIGHTS = ['親子共學', '兒童創意', '成人療癒', '小班教學']

export function AboutTeacher() {
  return (
    <section
      aria-labelledby="teacher-title"
      className="clay flex flex-col items-center gap-6 rounded-[2rem] px-5 py-8 md:flex-row md:gap-12 md:rounded-[2.5rem] md:p-12"
    >
      <div className="relative shrink-0">
        <div className="clay size-40 overflow-hidden rounded-full p-1.5 sm:size-52 md:size-64 md:p-2">
          <Image
            src="/images/teacher.jpg"
            alt="果子老師的黏土公仔：咖啡色捲髮、戴圓眼鏡、穿紫色毛衣和愛心圍裙，雙手托著臉頰微笑"
            width={600}
            height={600}
            sizes="(min-width: 768px) 256px, 160px"
            className="size-full rounded-full object-cover"
          />
        </div>
        <span className="clay absolute -right-4 bottom-2 rounded-full bg-accent px-3.5 py-1 font-heading text-sm text-accent-foreground md:-right-2 md:bottom-4 md:px-4 md:py-1.5 md:text-base">
          果子老師
        </span>
      </div>

      <div className="flex flex-col gap-4 text-center md:text-left">
        <h2 id="teacher-title" className="font-heading text-2xl text-balance sm:text-3xl md:text-4xl">
          嗨！我是果子老師
        </h2>
        <p className="leading-relaxed text-pretty text-muted-foreground">
          我最喜歡看大家捏出第一個作品時，眼睛亮起來的樣子。在教室裡沒有「捏錯」這件事，歪歪的小熊、扁扁的蛋糕都有自己的可愛。帶上好奇心就好，剩下的交給我和黏土吧！
        </p>
        <ul className="flex flex-wrap justify-center gap-2 md:justify-start">
          {HIGHLIGHTS.map((item) => (
            <li key={item} className="rounded-full bg-muted px-3.5 py-1.5 text-sm font-semibold md:px-4">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
