import {
  ArrowRight,
  Bell,
  ChevronRight,
  Flag,
  MapPin,
  ShieldCheck,
} from 'lucide-react'
import Link from 'next/link'
import { ResidentShell } from '@/components/resident-shell'
import { SosButton } from '@/components/sos-button'
import { WelfareCheckin } from '@/components/welfare-checkin'
import { Badge } from '@/components/ui/badge'
import {
  INCIDENT_META,
  INCIDENTS,
  MUNICIPAL_ALERTS,
  timeAgo,
} from '@/lib/data'

const QUICK_ACTIONS = [
  {
    href: '/report',
    label: 'Report an incident',
    hint: 'Anonymous tip line',
    icon: Flag,
  },
  {
    href: '/map',
    label: 'View incident map',
    hint: 'See what\u2019s nearby',
    icon: MapPin,
  },
  {
    href: '/patrol',
    label: 'Neighbourhood watch',
    hint: 'Patrols & check-ins',
    icon: ShieldCheck,
  },
  {
    href: '/alerts',
    label: 'Municipal alerts',
    hint: 'Power, water & ward',
    icon: Bell,
  },
]

export default function HomePage() {
  const nearby = [...INCIDENTS]
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 3)
  const topAlert = MUNICIPAL_ALERTS.find((a) => a.severity === 'critical')

  return (
    <ResidentShell title="Sentinel" subtitle="Good morning, Eleanor">
      <WelfareCheckin />

      <div className="space-y-6">
        <SosButton variant="hero" />

        {topAlert && (
          <Link
            href="/alerts"
            className="flex items-center gap-3 rounded-2xl border-2 border-warning/50 bg-warning/10 px-4 py-4 text-warning-foreground"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-warning text-warning-foreground">
              <Bell className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-wide text-warning">
                {topAlert.area}
              </p>
              <p className="truncate font-semibold text-foreground">{topAlert.title}</p>
            </div>
            <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
          </Link>
        )}

        <section aria-labelledby="quick-actions">
          <h2 id="quick-actions" className="mb-3 font-heading text-lg font-bold">
            Quick actions
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map(({ href, label, hint, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex min-h-32 flex-col justify-between rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-accent"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </span>
                <span>
                  <span className="block font-heading text-base font-bold leading-tight text-pretty">
                    {label}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{hint}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="nearby">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="nearby" className="font-heading text-lg font-bold">
              Near you
            </h2>
            <Link
              href="/map"
              className="flex items-center gap-1 text-sm font-semibold text-primary"
            >
              View map <ArrowRight className="size-4" />
            </Link>
          </div>
          <ul className="space-y-3">
            {nearby.map((inc) => {
              const meta = INCIDENT_META[inc.type]
              return (
                <li key={inc.id}>
                  <Link
                    href="/map"
                    className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:bg-accent"
                  >
                    <span
                      className="flex size-11 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `color-mix(in oklch, ${meta.color} 18%, transparent)` }}
                    >
                      <span
                        className="size-3 rounded-full"
                        style={{ backgroundColor: meta.color }}
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-pretty">{inc.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {meta.label} · {inc.distanceKm} km · {timeAgo(inc.reportedAt)}
                      </p>
                    </div>
                    <StatusBadge status={inc.status} />
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </ResidentShell>
  )
}

function StatusBadge({ status }: { status: 'pending' | 'dispatched' | 'resolved' }) {
  const map = {
    pending: { label: 'Pending', className: 'bg-warning/15 text-warning border-warning/30' },
    dispatched: { label: 'Dispatched', className: 'bg-primary/15 text-primary border-primary/30' },
    resolved: { label: 'Resolved', className: 'bg-success/15 text-success border-success/30' },
  } as const
  const s = map[status]
  return (
    <Badge variant="outline" className={`shrink-0 rounded-full px-3 py-1 font-semibold ${s.className}`}>
      {s.label}
    </Badge>
  )
}
