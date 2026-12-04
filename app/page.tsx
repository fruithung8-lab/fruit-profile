import { Hero } from '@/components/home/hero'
import { AboutTeacher } from '@/components/home/about-teacher'
import { ExploreLinks } from '@/components/home/explore-links'

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pt-3 pb-4 md:gap-24 md:pt-4 md:pb-8 md:px-8">
      <Hero />
      <AboutTeacher />
      <ExploreLinks />
    </main>
  )
}
