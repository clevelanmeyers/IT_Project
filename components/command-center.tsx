'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Radio,
  Send,
  ShieldAlert,
  Siren,
  Users,
} from 'lucide-react'
import { BroadcastComposer } from '@/components/broadcast-composer'
import { ThemeToggle } from '@/components/theme-toggle'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  INCIDENT_META,
  INCIDENTS,
  PATROLS,
  SOS_ALERTS,
  timeAgo,
  type Incident,
  type SosAlert,
} from '@/lib/data'
import { commandMarkers, type MapMarker } from '@/lib/markers'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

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

type QueueStatus = 'new' | 'dispatched' | 'resolved'

export function CommandCenter() {
  const [incidentStatus, setIncidentStatus] = useState<Record<string, QueueStatus>>(
    () => Object.fromEntries(INCIDENTS.map((i) => [i.id, i.status === 'resolved' ? 'resolved' : 'new'])),
  )
  const [sosStatus, setSosStatus] = useState<Record<string, QueueStatus>>(
    () => Object.fromEntries(SOS_ALERTS.map((s) => [s.id, 'new'])),
  )
  const [selected, setSelected] = useState<string | null>(SOS_ALERTS[0]?.id ?? null)

  const activeSos = SOS_ALERTS.filter((s) => sosStatus[s.id] !== 'resolved')
  const openIncidents = INCIDENTS.filter((i) => incidentStatus[i.id] !== 'resolved')

  const markers: MapMarker[] = useMemo(
    () => commandMarkers(INCIDENTS, SOS_ALERTS, PATROLS),
    [],
  )

  function dispatch(kind: 'sos' | 'incident', id: string) {
    if (kind === 'sos') setSosStatus((p) => ({ ...p, [id]: 'dispatched' }))
    else setIncidentStatus((p) => ({ ...p, [id]: 'dispatched' }))
    toast.success('Unit dispatched', { description: 'Nearest patrol notified and en route.' })
  }
  function resolve(kind: 'sos' | 'incident', id: string) {
    if (kind === 'sos') setSosStatus((p) => ({ ...p, [id]: 'resolved' }))
    else setIncidentStatus((p) => ({ ...p, [id]: 'resolved' }))
    toast('Marked resolved')
  }

  return (
    <div className="flex min-h-svh flex-col bg-background">
      {/* Top bar */}
      <header className="flex items-center justify-between gap-4 border-b border-border bg-card px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Button
            render={<Link href="/" />}
            variant="ghost"
            size="icon"
            className="rounded-full"
            aria-label="Back to resident app"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShieldAlert className="size-5" />
            </span>
            <div>
              <p className="font-heading text-base font-bold leading-none">Command Center</p>
              <p className="text-xs text-muted-foreground">Riverside District · Dispatch</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <BroadcastComposer />
          <ThemeToggle />
        </div>
      </header>

      {/* Stat strip */}
      <div className="grid grid-cols-2 gap-px border-b border-border bg-border md:grid-cols-4">
        <Stat icon={Siren} label="Active SOS" value={activeSos.length} tone="danger" />
        <Stat icon={ShieldAlert} label="Open incidents" value={openIncidents.length} tone="warning" />
        <Stat icon={Users} label="Patrols on duty" value={PATROLS.filter((p) => p.status !== 'off').length} tone="info" />
        <Stat icon={CheckCircle2} label="Resolved today" value={17} tone="success" />
      </div>

      {/* Main split */}
      <div className="grid flex-1 gap-0 lg:grid-cols-[1fr_420px]">
        {/* Map */}
        <div className="relative order-2 min-h-[320px] lg:order-1">
          <SafetyMap markers={markers} className="h-full min-h-[320px] w-full" />
          <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl border border-border bg-card/90 px-3 py-2 text-xs text-muted-foreground backdrop-blur">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-danger" /> SOS
              <span className="ml-2 size-2.5 rounded-full bg-warning" /> Incident
              <span className="ml-2 size-2.5 rounded-full bg-info" /> Patrol
            </div>
          </div>
        </div>

        {/* Queue */}
        <aside className="order-1 flex flex-col border-border lg:order-2 lg:border-l">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="font-heading text-lg font-bold">Live queue</h2>
            <Badge variant="secondary" className="rounded-full">
              {activeSos.length + openIncidents.length} open
            </Badge>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {activeSos.map((s) => (
              <SosCard
                key={s.id}
                alert={s}
                status={sosStatus[s.id]}
                selected={selected === s.id}
                onSelect={() => setSelected(s.id)}
                onDispatch={() => dispatch('sos', s.id)}
                onResolve={() => resolve('sos', s.id)}
              />
            ))}
            {openIncidents.map((i) => (
              <IncidentCard
                key={i.id}
                incident={i}
                status={incidentStatus[i.id]}
                selected={selected === i.id}
                onSelect={() => setSelected(i.id)}
                onDispatch={() => dispatch('incident', i.id)}
                onResolve={() => resolve('incident', i.id)}
              />
            ))}
            {activeSos.length + openIncidents.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
                All clear. No open items in the queue.
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: React.ElementType
  label: string
  value: number
  tone: 'danger' | 'warning' | 'info' | 'success'
}) {
  const toneClass = {
    danger: 'text-danger',
    warning: 'text-warning',
    info: 'text-info',
    success: 'text-success',
  }[tone]
  return (
    <div className="flex items-center gap-3 bg-card px-4 py-4">
      <Icon className={cn('size-5 shrink-0', toneClass)} />
      <div>
        <p className="font-heading text-2xl font-bold leading-none tabular-nums">{value}</p>
        <p className="mt-1 text-xs font-medium text-muted-foreground">{label}</p>
      </div>
    </div>
  )
}

function StatusPill({ status }: { status: QueueStatus }) {
  if (status === 'dispatched')
    return (
      <Badge className="gap-1 rounded-full bg-info text-info-foreground">
        <Send className="size-3" /> Dispatched
      </Badge>
    )
  if (status === 'resolved')
    return (
      <Badge className="gap-1 rounded-full bg-success text-success-foreground">
        <CheckCircle2 className="size-3" /> Resolved
      </Badge>
    )
  return (
    <Badge className="gap-1 rounded-full bg-danger text-danger-foreground">
      <Radio className="size-3" /> New
    </Badge>
  )
}

function SosCard({
  alert,
  status,
  selected,
  onSelect,
  onDispatch,
  onResolve,
}: {
  alert: SosAlert
  status: QueueStatus
  selected: boolean
  onSelect: () => void
  onDispatch: () => void
  onResolve: () => void
}) {
  return (
    <div
      onClick={onSelect}
      className={cn(
        'cursor-pointer rounded-2xl border-2 bg-card p-4 transition-colors',
        selected ? 'border-danger' : 'border-danger/30 hover:border-danger/60',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex size-3">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-danger opacity-60" />
            <span className="relative inline-flex size-3 rounded-full bg-danger" />
          </span>
          <p className="font-heading text-base font-bold text-danger">SOS · {alert.type}</p>
        </div>
        <StatusPill status={status} />
      </div>
      <p className="mt-2 font-semibold">{alert.residentName}</p>
      <p className="text-sm text-muted-foreground">{alert.address}</p>
      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-muted-foreground">
        <Clock className="size-3" /> {timeAgo(alert.triggeredAt)} · {alert.phone}
      </p>
      {status === 'new' && (
        <div className="mt-3 flex gap-2">
          <Button onClick={onDispatch} className="h-10 flex-1 gap-1 rounded-xl font-bold">
            <Send className="size-4" /> Dispatch
          </Button>
          <Button onClick={onResolve} variant="outline" className="h-10 rounded-xl">
            Resolve
          </Button>
        </div>
      )}
      {status === 'dispatched' && (
        <Button onClick={onResolve} variant="outline" className="mt-3 h-10 w-full rounded-xl">
          Mark resolved
        </Button>
      )}
    </div>
  )
}

function IncidentCard({
  incident,
  status,
  selected,
  onSelect,
  onDispatch,
  onResolve,
}: {
  incident: Incident
  status: QueueStatus
  selected: boolean
  onSelect: () => void
  onDispatch: () => void
  onResolve: () => void
}) {
  const meta = INCIDENT_META[incident.type]
  return (
    <div
      onClick={onSelect}
      className={cn(
        'cursor-pointer rounded-2xl border bg-card p-4 transition-colors',
        selected ? 'border-foreground' : 'border-border hover:border-muted-foreground/50',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full" style={{ backgroundColor: meta.color }} />
          <p className="font-semibold text-pretty">{incident.title}</p>
        </div>
        <StatusPill status={status} />
      </div>
      <p className="mt-1 text-sm text-muted-foreground text-pretty">{incident.description}</p>
      <p className="mt-1 flex flex-wrap items-center gap-1 text-xs font-medium text-muted-foreground">
        <Clock className="size-3" /> {timeAgo(incident.reportedAt)} · {meta.label}
        {incident.anonymous && ' · Anonymous tip'}
      </p>
      {status === 'new' && (
        <div className="mt-3 flex gap-2">
          <Button onClick={onDispatch} variant="secondary" className="h-10 flex-1 gap-1 rounded-xl font-bold">
            <Send className="size-4" /> Dispatch
          </Button>
          <Button onClick={onResolve} variant="outline" className="h-10 rounded-xl">
            Resolve
          </Button>
        </div>
      )}
      {status === 'dispatched' && (
        <Button onClick={onResolve} variant="outline" className="mt-3 h-10 w-full rounded-xl">
          Mark resolved
        </Button>
      )}
    </div>
  )
}
