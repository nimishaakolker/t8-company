import { Suspense }         from 'react'
import { CompanyHero }      from './_components/CompanyHero'
import { TabNav }           from './_components/TabNav'
import { TabPanel }         from './_components/TabPanel'
import { Sidebar }          from './_components/Sidebar'
import { Footer }           from './_components/Footer'
import { MobileBottomNav }  from '@/components/layout/MobileBottomNav'

/**
 * Company Page — server component shell.
 *
 * Backend integration (when API is ready):
 *   import { getCompany } from '@/lib/api/company.api'
 *   import { setCompanyData } from '@/store/slices/companySlice'
 *   const data = await getCompany('throne8')
 *   store.dispatch(setCompanyData(data))
 */
export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-[#f7f3ef]">
      <CompanyHero />
      <TabNav />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex gap-6 items-start">
          <div className="flex-1 min-w-0">
            <Suspense fallback={
              <div className="py-16 flex justify-center">
                <div className="w-5 h-5 border-2 border-[#d4c4b5] border-t-[#4a3728] rounded-full animate-spin" />
              </div>
            }>
              <TabPanel />
            </Suspense>
          </div>
          <div className="hidden lg:block w-72 xl:w-80 shrink-0">
            <Sidebar />
          </div>
        </div>
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  )
}