'use client'

import {
  CloudLightning,
  Droplet,
  Landmark,
  Shield,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import {
  ALERT_META,
  type AlertCategory,
  MUNICIPAL_ALERTS,
  timeAgo,
} from '@/lib/data'
import { cn } from '@/lib/utils'

const ICONS: Record<AlertCategory, typeof Zap> = {
  power: Zap,
  water: Droplet,
  ward: Landmark,
  safety: Shield,
  weather: CloudLightning,
}

const CATEGORIES = Object.keys(ALERT_META) as AlertCategory[]

const SEVERITY: Record<
  string,
  { label: string; className: string }
> = {
  info: { label: 'Info', className: 'bg-primary/15 text-primary border-primary/30' },
  warning: { label: 'Warning', className: 'bg-warning/15 text-warning border-warning/30' },
  critical: {
    label: 'Critical',
    className: 'bg-destructive/15 text-destructive border-destructive/30',
  },
}

export function AlertsFeed() {
  const [subs, setSubs] = useState<Record<AlertCategory, boolean>>({
    power: true,
    water: true,
    ward: false,
    safety: true,
    weather: true,
  })

  function toggle(cat: AlertCategory, on: boolean) {
    setSubs((prev) => ({ ...prev, [cat]: on }))
    toast(
      on
        ? `Push notifications on for ${ALERT_META[cat].label}`
        : `Muted ${ALERT_META[cat].label} notifications`,
    )
  }

  const feed = [...MUNICIPAL_ALERTS].sort(
    (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime(),
  )

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border bg-card p-5">
        <h2 className="mb-4 font-heading text-lg font-bold">Notification preferences</h2>
        <ul className="divide-y divide-border">
          {CATEGORIES.map((cat) => {
            const Icon = ICONS[cat]
            return (
              <li key={cat} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-foreground">
                  <Icon className="size-5" />
                </span>
                <span className="flex-1 font-semibold">{ALERT_META[cat].label}</span>
                <Switch
                  checked={subs[cat]}
                  onCheckedChange={(v) => toggle(cat, v)}
                  aria-label={`Push notifications for ${ALERT_META[cat].label}`}
                />
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 font-heading text-lg font-bold">Latest updates</h2>
        <ul className="space-y-3">
          {feed.map((a) => {
            const Icon = ICONS[a.category]
            const sev = SEVERITY[a.severity]
            return (
              <li
                key={a.id}
                className={cn(
                  'rounded-2xl border bg-card p-5',
                  a.severity === 'critical'
                    ? 'border-destructive/40'
                    : 'border-border',
                )}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      'flex size-11 shrink-0 items-center justify-center rounded-xl',
                      a.severity === 'critical'
                        ? 'bg-destructive/15 text-destructive'
                        : 'bg-secondary text-foreground',
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-base font-bold text-pretty">{a.title}</h3>
                      <Badge variant="outline" className={cn('rounded-full text-xs', sev.className)}>
                        {sev.label}
                      </Badge>
                    </div>
                    <p className="mt-1 text-pretty text-muted-foreground">{a.body}</p>
                    <p className="mt-2 text-xs font-medium text-muted-foreground">
                      {ALERT_META[a.category].label} · {a.area} · {timeAgo(a.postedAt)}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
