'use client'

import {
  HeartPulse,
  MapPin,
  Phone,
  ShieldAlert,
  TriangleAlert,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Resident medical profile shown to responders when an SOS is active.
const MEDICAL_PROFILE = {
  name: 'Eleanor Adams',
  age: 78,
  bloodType: 'B+',
  conditions: ['Atrial fibrillation', 'Osteoporosis'],
  allergies: ['Aspirin', 'Latex'],
  medications: ['Apixaban 5mg', 'Calcium + Vit D'],
  emergencyContact: 'Son — Michael Adams · 083 555 4410',
  address: '14 Oak Avenue, Ward 12',
}

type Phase = 'idle' | 'arming' | 'active'

export function SosButton({ variant = 'hero' }: { variant?: 'hero' | 'floating' }) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [count, setCount] = useState(5)
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clear = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = null
  }, [])

  const startArming = useCallback(() => {
    if (phase !== 'idle') return
    setCount(5)
    setPhase('arming')
  }, [phase])

  const cancel = useCallback(() => {
    clear()
    setPhase('idle')
    setCount(5)
  }, [clear])

  const goActive = useCallback(() => {
    clear()
    setPhase('active')
    // Broadcast live GPS location
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setCoords({ lat: -26.1076, lng: 28.0567 }),
        { enableHighAccuracy: true, timeout: 4000 },
      )
    } else {
      setCoords({ lat: -26.1076, lng: 28.0567 })
    }
  }, [clear])

  useEffect(() => {
    if (phase !== 'arming') return
    timerRef.current = setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          goActive()
          return 0
        }
        return c - 1
      })
    }, 1000)
    return clear
  }, [phase, goActive, clear])

  return (
    <>
      {variant === 'hero' ? (
        <button
          type="button"
          onClick={startArming}
          aria-label="Trigger emergency SOS"
          className="group relative flex w-full flex-col items-center justify-center gap-3 rounded-3xl bg-destructive px-6 py-10 text-destructive-foreground shadow-lg transition-transform active:scale-[0.98]"
        >
          <span className="pointer-events-none absolute inset-0 rounded-3xl bg-destructive sos-ping" />
          <span className="relative flex size-20 items-center justify-center rounded-full bg-destructive-foreground/15 ring-4 ring-destructive-foreground/25">
            <ShieldAlert className="size-11" strokeWidth={2.2} />
          </span>
          <span className="relative font-heading text-3xl font-extrabold tracking-tight">
            Emergency SOS
          </span>
          <span className="relative text-base font-medium text-destructive-foreground/85">
            Tap to alert responders &amp; neighbours
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={startArming}
          aria-label="Trigger emergency SOS"
          className="fixed bottom-24 right-5 z-30 flex size-20 flex-col items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow-xl transition-transform active:scale-95 sm:right-[max(1.25rem,calc(50%-20rem))]"
        >
          <span className="pointer-events-none absolute inset-0 rounded-full bg-destructive sos-ping" />
          <ShieldAlert className="relative size-8" strokeWidth={2.2} />
          <span className="relative text-xs font-bold">SOS</span>
        </button>
      )}

      {/* Arming countdown overlay */}
      {phase === 'arming' && (
        <div
          role="alertdialog"
          aria-label="SOS arming, cancel to stop"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-destructive/95 px-6 text-center text-destructive-foreground backdrop-blur-sm"
        >
          <p className="font-heading text-2xl font-bold">Sending emergency alert</p>
          <div className="relative flex size-56 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-destructive-foreground/15 sos-ping" />
            <span className="flex size-48 items-center justify-center rounded-full border-8 border-destructive-foreground/40">
              <span className="font-heading text-8xl font-black tabular-nums">{count}</span>
            </span>
          </div>
          <p className="max-w-sm text-lg font-medium text-destructive-foreground/90">
            Your live location will be shared with dispatch and nearby patrols.
          </p>
          <Button
            onClick={cancel}
            className="h-16 w-full max-w-sm rounded-2xl bg-destructive-foreground text-xl font-bold text-destructive hover:bg-destructive-foreground/90"
          >
            <X className="mr-2 size-6" /> Cancel — I&apos;m safe
          </Button>
        </div>
      )}

      {/* Active broadcast overlay with medical profile */}
      {phase === 'active' && (
        <div
          role="alertdialog"
          aria-label="SOS active"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background"
        >
          <div className="flex items-center gap-3 bg-destructive px-5 py-5 text-destructive-foreground">
            <span className="relative flex size-12 items-center justify-center rounded-full bg-destructive-foreground/15">
              <span className="absolute inset-0 rounded-full bg-destructive-foreground/20 sos-ping" />
              <ShieldAlert className="relative size-6" />
            </span>
            <div className="flex-1">
              <p className="font-heading text-xl font-extrabold">SOS active</p>
              <p className="text-sm text-destructive-foreground/85">
                Broadcasting your location live
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-2xl flex-1 space-y-4 px-5 py-6">
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
              <MapPin className="size-6 shrink-0 text-destructive" />
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">Live location shared</p>
                <p className="truncate font-mono text-base font-semibold">
                  {coords
                    ? `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`
                    : 'Acquiring GPS…'}
                </p>
                <p className="text-sm text-muted-foreground">{MEDICAL_PROFILE.address}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <StatusChip label="Dispatch notified" done />
              <StatusChip label="Nearby patrols alerted" done />
              <StatusChip label="Armed response en route" />
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="mb-3 flex items-center gap-2 text-destructive">
                <HeartPulse className="size-6" />
                <h2 className="font-heading text-lg font-bold text-foreground">
                  Medical profile
                </h2>
              </div>
              <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                <Field label="Name" value={`${MEDICAL_PROFILE.name}, ${MEDICAL_PROFILE.age}`} />
                <Field label="Blood type" value={MEDICAL_PROFILE.bloodType} />
                <Field label="Conditions" value={MEDICAL_PROFILE.conditions.join(', ')} />
                <Field label="Allergies" value={MEDICAL_PROFILE.allergies.join(', ')} />
                <Field label="Medications" value={MEDICAL_PROFILE.medications.join(', ')} />
                <Field label="Emergency contact" value={MEDICAL_PROFILE.emergencyContact} />
              </dl>
            </div>

            <a
              href="tel:10111"
              className="flex h-16 items-center justify-center gap-3 rounded-2xl bg-destructive text-xl font-bold text-destructive-foreground"
            >
              <Phone className="size-6" /> Call emergency line
            </a>
          </div>

          <div className="sticky bottom-0 border-t border-border bg-background/95 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] backdrop-blur">
            <Button
              onClick={cancel}
              variant="outline"
              className="h-14 w-full rounded-2xl border-2 text-lg font-bold"
            >
              I&apos;m safe — stand down alert
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

function StatusChip({ label, done }: { label: string; done?: boolean }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold',
        done
          ? 'border-success/40 bg-success/10 text-success'
          : 'border-warning/40 bg-warning/10 text-warning',
      )}
    >
      {done ? (
        <span className="size-2.5 rounded-full bg-success" />
      ) : (
        <TriangleAlert className="size-4" />
      )}
      {label}
    </div>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-base font-semibold text-pretty">{value || '—'}</dd>
    </div>
  )
}
