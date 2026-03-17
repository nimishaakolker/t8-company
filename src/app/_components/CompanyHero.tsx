'use client'
import Image from 'next/image'
import { useCallback } from 'react'
import { Bell, BellRing, UserPlus, UserCheck, ExternalLink, MapPin, Users, Zap } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/hooks/useAppStore'
import { toggleFollow, toggleNotifications } from '@/store/slices/uiSlice'
import { incrementFollowers, decrementFollowers } from '@/store/slices/companySlice'
import { formatNumber } from '@/lib/utils'

export function CompanyHero() {
  const dispatch   = useAppDispatch()
  const meta       = useAppSelector((s) => s.company.meta)
  const jobs       = useAppSelector((s) => s.company.jobs)
  const following  = useAppSelector((s) => s.ui.followingCompany)
  const notifOn    = useAppSelector((s) => s.ui.notificationsEnabled)
  const activeJobs = jobs.filter((j) => j.isActive).length

  const handleFollow = useCallback(() => {
    dispatch(toggleFollow())
    following ? dispatch(decrementFollowers()) : dispatch(incrementFollowers())
  }, [dispatch, following])

  const handleNotif = useCallback(() => dispatch(toggleNotifications()), [dispatch])

  return (
    <section className="relative overflow-hidden bg-[#f7f3ef]">

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{ backgroundImage: 'radial-gradient(#4a3728 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      {/* Blur blobs */}
      <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[#d4c4b5] opacity-40 blur-[80px] pointer-events-none" />
      <div className="absolute top-0 right-[30%] w-56 h-56 rounded-full bg-[#e0d8cf] opacity-30 blur-[60px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">

          {/* ── LEFT — identity ── */}
          <div className="flex-1 min-w-0">

            {/* Industry pill */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4a3728]/[0.07] border border-[#4a3728]/10 mb-4">
              <Zap className="w-3 h-3 text-[#c9a882]" />
              <span className="text-[10px] font-bold text-[#6b5847] uppercase tracking-[0.18em]">{meta.subIndustry}</span>
              {meta.isVerified && (
                <>
                  <span className="text-[#d4c4b5]">·</span>
                  <span className="text-[10px] font-bold text-emerald-600">✓ Verified</span>
                </>
              )}
            </div>

            {/* Big name — font shrinks based on length */}
            <h1 className={[
              'font-black text-[#2d1f14] leading-[1.0] tracking-tight mb-3',
              meta.name.length > 20 ? 'text-2xl sm:text-3xl' :
              meta.name.length > 12 ? 'text-3xl sm:text-4xl lg:text-5xl' :
                                      'text-4xl sm:text-5xl lg:text-[58px]',
            ].join(' ')}>
              {meta.name}<span className="text-[#c9a882]">.</span>
            </h1>

            {/* Tagline with accent bar */}
            <div className="flex gap-3 mb-5 max-w-lg">
              <div className="w-[3px] shrink-0 self-stretch rounded-full bg-gradient-to-b from-[#c9a882] via-[#c9a882]/40 to-transparent" />
              <p className="text-[#6b5847] text-[13px] sm:text-sm leading-relaxed">{meta.description}</p>
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { Icon: MapPin, label: meta.headquarters.city + ', India' },
                { Icon: Users,  label: meta.size                          },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#d4c4b5] text-xs font-medium text-[#6b5847] shadow-[0_1px_2px_rgba(74,55,40,0.05)]">
                  <Icon className="w-3.5 h-3.5 text-[#9d8876]" />
                  {label}
                </div>
              ))}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#d4c4b5] text-xs font-medium text-[#6b5847] shadow-[0_1px_2px_rgba(74,55,40,0.05)]">
                Est. {meta.founded}
              </div>
            </div>

            {/* Stat cards */}
            <div className="flex gap-2 sm:gap-2.5 mb-6">
              {[
                { value: formatNumber(meta.followers), label: 'Followers' },
                { value: '50K+',                       label: 'Users'     },
                { value: '28+',                        label: 'Countries' },
              ].map(({ value, label }) => (
                <div key={label} className="flex-1 max-w-[96px] bg-white border border-[#d4c4b5] rounded-xl px-3 py-2.5 shadow-[0_1px_4px_rgba(74,55,40,0.07)] text-center">
                  <p className="text-lg sm:text-xl font-black text-[#2d1f14] leading-none">{value}</p>
                  <p className="text-[9px] text-[#6b5847]/50 font-semibold mt-1.5 uppercase tracking-[0.1em]">{label}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button onClick={handleFollow}
                className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold border transition-all active:scale-[0.98] ${
                  following
                    ? 'bg-[#f0ebe5] text-[#4a3728] border-[#d4c4b5] hover:bg-[#e8e0d8]'
                    : 'bg-[#4a3728] text-[#e0d8cf] border-[#4a3728] hover:bg-[#3a2a1e] shadow-sm'
                }`}>
                {following ? <UserCheck className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                {following ? 'Following' : 'Follow'}
              </button>
              <button onClick={handleNotif} aria-label="Toggle notifications"
                className={`p-2.5 rounded-xl border transition-all ${
                  notifOn
                    ? 'bg-[#4a3728] text-[#e0d8cf] border-[#4a3728]'
                    : 'bg-white text-[#6b5847] border-[#d4c4b5] hover:border-[#4a3728] hover:text-[#4a3728]'
                }`}>
                {notifOn ? <BellRing className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
              </button>
              <a href={meta.website} target="_blank" rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white text-[#6b5847] border border-[#d4c4b5] hover:border-[#4a3728] hover:text-[#4a3728] transition-all">
                <ExternalLink className="w-4 h-4" />
              </a>

              {meta.isHiring && (
                <div className="flex items-center gap-1.5 ml-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-semibold text-emerald-700">Hiring · {activeJobs} open</span>
                </div>
              )}
            </div>
          </div>

          {/* ── RIGHT — banner image as tall card ── */}
          <div className="w-full lg:w-[420px] xl:w-[480px] shrink-0 lg:self-stretch">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(74,55,40,0.14)] border border-[#d4c4b5] h-full min-h-[300px]">


              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85&auto=format&fit=crop"
                alt="Throne8 workspace"
                fill priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
              {/* Dark gradient at bottom for label */}
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(45,31,20,0.75) 0%, transparent 55%)' }} />

              {/* Label overlay */}
              <div className="absolute bottom-0 inset-x-0 p-5">
                <p className="text-[10px] font-bold text-[#c9a882] uppercase tracking-[0.2em] mb-1">— Bhopal, India</p>
                <p className="text-white font-black text-lg leading-tight">
                  Building the future<br />of networking.
                </p>
                <a href={meta.website} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-lg bg-white/15 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold hover:bg-white/25 transition-colors">
                  <ExternalLink className="w-3 h-3" />
                  Visit throne8.com
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-px bg-[#d4c4b5]" />
    </section>
  )
}