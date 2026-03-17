'use client'
import dynamic from 'next/dynamic'
import { useAppSelector } from '@/hooks/useAppStore'

const Spinner = () => (
  <div className="py-16 flex justify-center">
    <div className="w-5 h-5 border-2 border-[#d4c4b5] border-t-[#4a3728] rounded-full animate-spin" />
  </div>
)

const OverviewTab  = dynamic(() => import('@/app/overview/_components/OverviewTab').then(m => ({ default: m.OverviewTab })),   { loading: () => <Spinner />, ssr: false })
const AboutTab     = dynamic(() => import('@/app/about/_components/AboutTab').then(m => ({ default: m.AboutTab })),             { loading: () => <Spinner />, ssr: false })
const PostsTab     = dynamic(() => import('@/app/posts/_components/PostsTab').then(m => ({ default: m.PostsTab })),             { loading: () => <Spinner />, ssr: false })
const LifeTab      = dynamic(() => import('@/app/life/_components/LifeTab').then(m => ({ default: m.LifeTab })),                { loading: () => <Spinner />, ssr: false })
const JobsTab      = dynamic(() => import('@/app/jobs/_components/JobsTab').then(m => ({ default: m.JobsTab })),                { loading: () => <Spinner />, ssr: false })
const ProductsTab  = dynamic(() => import('@/app/products/_components/ProductsTab').then(m => ({ default: m.ProductsTab })),    { loading: () => <Spinner />, ssr: false })

export function TabPanel() {
  const activeTab = useAppSelector((s) => s.ui.activeTab)
  const PANELS = { overview: OverviewTab, about: AboutTab, posts: PostsTab, life: LifeTab, jobs: JobsTab, products: ProductsTab } as const
  const Panel = PANELS[activeTab as keyof typeof PANELS] ?? OverviewTab
  return (
    <div role="tabpanel" className="min-h-[60vh]">
      <Panel />
    </div>
  )
}
