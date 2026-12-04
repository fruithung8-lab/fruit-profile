import 'server-only'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { imageSize } from 'image-size'
import scheduleJson from '@/data/schedule.json'
import galleryJson from '@/data/gallery.json'

export type TimeSlot = {
  id: string
  label: string
  start: string
  end: string
}

export type Day = {
  id: string
  label: string
}

export type ClassInfo = {
  hasClass: boolean
  title?: string
}

export type ScheduleData = {
  title: string
  note?: string
  timeSlots: TimeSlot[]
  days: Day[]
  classes: Record<string, Record<string, ClassInfo | undefined> | undefined>
}

export type Work = {
  id: string
  title: string
  src: string
  tags: string[]
  width: number
  height: number
}

export type GalleryData = {
  pageSize: number
  works: Work[]
  tags: string[]
}

type RawGallery = {
  imageFolder: string
  pageSize?: number
  works: { id: string; file: string; title: string; tags: string[] }[]
}

export function getSchedule(): ScheduleData {
  return scheduleJson as ScheduleData
}

function readImageSize(publicPath: string) {
  try {
    const buffer = readFileSync(path.join(process.cwd(), 'public', publicPath))
    const { width, height } = imageSize(buffer)
    return { width: width ?? 800, height: height ?? 800 }
  } catch {
    return { width: 800, height: 800 }
  }
}

export function getGallery(): GalleryData {
  const raw = galleryJson as RawGallery
  const folder = raw.imageFolder.replace(/\/$/, '')
  const works = raw.works.map((w) => {
    const src = `${folder}/${w.file}`
    return { id: w.id, title: w.title, tags: w.tags, src, ...readImageSize(src) }
  })
  const tags = Array.from(new Set(works.flatMap((w) => w.tags)))
  return { pageSize: raw.pageSize ?? 6, works, tags }
}
