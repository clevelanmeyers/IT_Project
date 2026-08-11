'use client'

import {
  Clock,
  Footprints,
  MapPin,
  Play,
  Radio,
  Square,
  Users,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PATROLS, timeAgo } from '@/lib/data'

export function PatrolTracker() {
  const [live, setLive] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [checkpoints, setCheckpoints] = useState(0)

  useEffect(() => {
    if (!live) return
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [live])

  function startShift() {
    setLive(true)
    setElapsed(0)
    setCheckpoints(0)
    toast.success('Live patrol started', {
      description: 'Your location is now shared with the command center.',
    })
  }

  function endShift() {
    setLive(false)
    toast('Patrol ended', {
      description: `Logged ${formatDuration(elapsed)} · ${checkpoints} checkpoints.`,
    })
  }

  const others = PATROLS.filter((p) => p.status === 'active')
  const scheduled = PATROLS.filter((p) => p.status === 'scheduled')

  return (
    <div className="space-y-6">
      {/* My shift */}
      <div className="overflow-hidden rounded-3xl border border-border bg-card">
        <div className="flex items-center gap-3 border-b border-border bg-secondary/50 px-5 py-4">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Footprints className="size-5" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-bold">My patrol shift</h2>
            <p className="text-sm text-muted-foreground">Watch Team Alpha</p>
          </div>
          {live && (
            <Badge className="ml-auto gap-1.5 rounded-full bg-destructive text-destructive-foreground">
              <Radio className="size-3.5 animate-pulse" /> LIVE
            </Badge>
          )}
        </div>

        <div className="p-5">
          {live ? (
            <>
              <div className="grid grid-cols-2 gap-3">
                <Stat icon={Clock} label="Elapsed" value={formatDuration(elapsed)} />
                <Stat icon={MapPin} label="Checkpoints" value={String(checkpoints)} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="h-14 rounded-2xl text-base font-bold"
                  onClick={() => {
                    setCheckpoints((c) => c + 1)
                    toast.success('Checkpoint logged')
                  }}
                >
                  <MapPin className="mr-1 size-5" /> Log checkpoint
                </Button>
                <Button
                  className="h-14 rounded-2xl bg-destructive text-base font-bold text-destructive-foreground hover:bg-destructive/90"
                  onClick={endShift}
                >
                  <Square className="mr-1 size-5 fill-current" /> End patrol
                </Button>
              </div>
            </>
          ) : (
            <>
              <p className="mb-4 text-pretty text-muted-foreground">
                Start a live patrol to share your location with the command center and log
                your route and status updates.
              </p>
              <Button
                onClick={startShift}
                className="h-16 w-full rounded-2xl text-xl font-bold"
              >
                <Play className="mr-2 size-6 fill-current" /> Start live patrol
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Active patrols */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 font-heading text-lg font-bold">
          <Users className="size-5 text-primary" /> Active patrols
        </h2>
        <ul className="space-y-3">
          {others.map((p) => (
            <li
              key={p.id}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-success/15 font-bold text-success">
                {p.memberName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{p.memberName}</p>
                <p className="text-sm text-muted-foreground">
                  {p.team} · {p.checkpoints} checkpoints
                </p>
              </div>
              <Badge className="gap-1.5 rounded-full bg-success/15 text-success">
                <span className="size-2 rounded-full bg-success" /> On patrol
              </Badge>
            </li>
          ))}
        </ul>
      </section>

      {/* Scheduled */}
      {scheduled.length > 0 && (
        <section>
          <h2 className="mb-3 flex items-center gap-2 font-heading text-lg font-bold">
            <Clock className="size-5 text-muted-foreground" /> Upcoming shifts
          </h2>
          <ul className="space-y-3">
            {scheduled.map((p) => (
              <li
                key={p.id}
                className="flex items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 p-4"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-muted font-bold text-muted-foreground">
                  {p.memberName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{p.memberName}</p>
                  <p className="text-sm text-muted-foreground">{p.team}</p>
                </div>
                <span className="text-sm font-semibold text-muted-foreground">
                  Starts {timeAgo(p.startedAt)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl bg-secondary/50 p-4">
      <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Icon className="size-4" /> {label}
      </p>
      <p className="mt-1 font-heading text-3xl font-extrabold tabular-nums">{value}</p>
    </div>
  )
}

function formatDuration(secs: number) {
  const h = Math.floor(secs / 3600)
  const m = Math.floor((secs % 3600) / 60)
  const s = secs % 60
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
