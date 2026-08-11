'use client'

import dynamic from 'next/dynamic'
import { useMemo, useState } from 'react'
import {
  incidentMarkers,
  homeMarker,
  type MapMarker,
} from '@/components/safety-map'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  INCIDENT_META,
  INCIDENTS,
  type IncidentType,
  timeAgo,
} from '@/lib/data'
import { cn } from '@/lib/utils'

const SafetyMap = dynamic(
  () => import('@/components/safety-map').then((m) => m.SafetyMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
        Loading map…
      </div>
    ),
  },
)

const RADII = [1, 5, 10] as const
const TYPES = Object.keys(INCIDENT_META) as IncidentType[]

export function IncidentMapView() {
  const [radius, setRadius] = useState<(typeof RADII)[number]>(5)
  const [active, setActive] = useState<Set<IncidentType>>(new Set(TYPES))

  const filtered = useMemo(
    () =>
      INCIDENTS.filter(
        (i) => i.distanceKm <= radius && active.has(i.type),
      ).sort((a, b) => a.distanceKm - b.distanceKm),
    [radius, active],
  )

  const markers: MapMarker[] = useMemo(
    () => [homeMarker, ...incidentMarkers(filtered)],
    [filtered],
  )

  function toggle(t: IncidentType) {
    setActive((prev) => {
      const next = new Set(prev)
      if (next.has(t)) next.delete(t)
      else next.add(t)
      return next
    })
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
        <SafetyMap markers={markers} radiusKm={radius} className="h-[380px] w-full" />
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-muted-foreground">Search radius</p>
        <div className="grid grid-cols-3 gap-2">
          {RADII.map((r) => (
            <Button
              key={r}
              onClick={() => setRadius(r)}
              variant={radius === r ? 'default' : 'outline'}
              className="h-12 rounded-xl text-base font-bold"
            >
              {r} km
            </Button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-muted-foreground">Filter types</p>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => {
            const meta = INCIDENT_META[t]
            const on = active.has(t)
            return (
              <button
                key={t}
                type="button"
                onClick={() => toggle(t)}
                aria-pressed={on}
                className={cn(
                  'flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition-colors',
                  on
                    ? 'border-transparent bg-foreground text-background'
                    : 'border-border bg-card text-muted-foreground hover:bg-accent',
                )}
              >
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: meta.color }}
                />
                {meta.label}
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold">
            {filtered.length} report{filtered.length === 1 ? '' : 's'} within {radius} km
          </h2>
        </div>
        <ul className="space-y-3">
          {filtered.map((inc) => {
            const meta = INCIDENT_META[inc.type]
            return (
              <li
                key={inc.id}
                className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4"
              >
                <span
                  className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `color-mix(in oklch, ${meta.color} 18%, transparent)` }}
                >
                  <span className="size-3 rounded-full" style={{ backgroundColor: meta.color }} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-pretty">{inc.title}</p>
                    {inc.anonymous && (
                      <Badge variant="secondary" className="rounded-full text-xs">
                        Anonymous
                      </Badge>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground text-pretty">
                    {inc.description}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {meta.label} · {inc.distanceKm} km away · {timeAgo(inc.reportedAt)}
                  </p>
                </div>
              </li>
            )
          })}
          {filtered.length === 0 && (
            <li className="rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">
              No reports match your filters.
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}
