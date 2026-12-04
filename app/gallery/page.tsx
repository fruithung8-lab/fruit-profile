import type { Metadata } from 'next'
import { getGallery } from '@/lib/data'
import { GalleryWall } from '@/components/gallery/gallery-wall'

export const metadata: Metadata = {
  title: '作品集',
  description: '果子黏土教室的黏土作品牆：甜點、小動物、植物與吊飾，依標籤瀏覽學員作品。',
}

export default function GalleryPage() {
  const gallery = getGallery()

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 pt-4 md:gap-4 md:px-8 md:pt-6">
      <div className="flex flex-col items-center gap-2 text-center md:gap-3">
        <h1 className="font-heading text-3xl text-balance md:text-5xl">作品集</h1>
        <p className="max-w-xl leading-relaxed text-pretty text-muted-foreground">
          每一件都是在教室裡一點一點捏出來的小寶貝，點選標籤找找你喜歡的主題。
        </p>
      </div>

      <GalleryWall works={gallery.works} tags={gallery.tags} pageSize={gallery.pageSize} />
    </main>
  )
}
