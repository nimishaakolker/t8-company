'use client';
import { Target, Lightbulb, Shield, Globe } from 'lucide-react';
import { useAbout } from '../_hooks/useAbout';
import { MilestoneItem } from './MilestoneItem';
import { Card, SectionHeading } from '@/components/ui';
import { formatNumber } from '@/lib/utils';
import type { ElementType } from 'react';

interface Pillar { icon: ElementType; title: string; text: string; }

const PILLARS: Pillar[] = [
  { icon: Target,     title: 'Our Mission', text: 'To empower every professional with AI-driven tools that make meaningful connections effortless, secure, and scalable for millions.'         },
  { icon: Lightbulb,  title: 'Our Vision',  text: 'A world where talent finds opportunity with zero friction — your next career-defining connection is always one intelligent introduction away.' },
  { icon: Shield,     title: 'Our Promise', text: 'Enterprise-grade security, always-on reliability, transparent data practices. Your data belongs to you — full stop.'                        },
  { icon: Globe,      title: 'Our Impact',  text: 'Built in India for the world. Proving that world-class professional infrastructure can emerge from Tier-2 cities and change global careers.'  },
];

export function AboutTab() {
  const { milestones, meta } = useAbout();

  return (
    <div className="space-y-8 animate-slide-up">

      {/* Pillars */}
      <div className="grid sm:grid-cols-2 gap-4">
        {PILLARS.map(({ icon: Icon, title, text }) => (
          <Card key={title} hoverable padding="lg" className="group">
            <div className="w-10 h-10 bg-brand-brown rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300">
              <Icon className="w-5 h-5 text-brand-cream" />
            </div>
            <h3 className="text-lg font-bold text-brand-brown mb-2 font-display">{title}</h3>
            <p className="text-sm text-brand-brown/75 leading-relaxed">{text}</p>
          </Card>
        ))}
      </div>

      {/* Story */}
      <Card padding="lg">
        <SectionHeading className="mb-4">Our Story</SectionHeading>
        <div className="space-y-4 text-sm text-brand-brown/80 leading-relaxed">
          <p className="text-base font-medium text-brand-brown">
            Throne8 was born out of a simple frustration: professional networking was broken.
          </p>
          <p>
            Platforms were noisy, connections were hollow, and the technology underneath hadn&apos;t
            fundamentally changed in a decade. In 2022, Honey Sharma and a small team of engineers
            in Bhopal decided to rebuild professional networking from scratch — with AI at the core,
            security as a first principle, and scalability as a requirement, not an afterthought.
          </p>
          <p>
            Today, over 50,000 professionals across 28 countries trust Throne8 to build their careers,
            recruit world-class teams, and grow their networks. We&apos;re just getting started.
          </p>
        </div>
      </Card>

      {/* Timeline */}
      <Card padding="lg">
        <SectionHeading subtitle="Key moments in our journey" className="mb-8">Our Timeline</SectionHeading>
        <div className="relative">
          <div className="absolute left-6 top-2 bottom-2 w-px" aria-hidden="true"
            style={{ background: 'linear-gradient(to bottom, #4a3728, #8b6f47, #e0d8cf)' }} />
          <div className="space-y-8">
            {milestones.map((m, idx) => (
              <MilestoneItem key={m.id} milestone={m} isLast={idx === milestones.length - 1} />
            ))}
          </div>
        </div>
      </Card>

      {/* By the numbers */}
      <Card padding="lg">
        <SectionHeading className="mb-6">By the Numbers</SectionHeading>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { n: '50K+',                            label: 'Active users'    },
            { n: '28+',                             label: 'Countries'       },
            { n: `${meta.employeeCount}`,            label: 'Team members'   },
            { n: '₹17.5Cr',                         label: 'Raised to date' },
          ].map(({ n, label }) => (
            <div key={label}>
              <p className="text-3xl font-black text-brand-brown font-display">{n}</p>
              <p className="text-xs text-brand-brown/60 font-medium mt-1">{label}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
