'use client'

import { HeartHandshake, PhoneCall, TriangleAlert } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

// Seconds before an unacknowledged check-in escalates (shortened for demo).
const ESCALATE_AFTER = 30

export function WelfareCheckin() {
  const [open, setOpen] = useState(false)
  const [remaining, setRemaining] = useState(ESCALATE_AFTER)
  const [escalated, setEscalated] = useState(false)
  const tick = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 900)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open || escalated) return
    tick.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setEscalated(true)
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => {
      if (tick.current) clearInterval(tick.current)
    }
  }, [open, escalated])

  function confirmSafe() {
    setOpen(false)
    toast.success('Thanks, Eleanor — glad you\u2019re safe today.', {
      description: 'Your daily welfare check-in is recorded.',
    })
  }

  function needHelp() {
    setOpen(false)
    toast.error('Help is on the way', {
      description: 'Your CPF manager and emergency contact have been notified.',
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-w-md gap-0 rounded-3xl p-0"
        showCloseButton={false}
      >
        <div
          className={
            escalated
              ? 'rounded-t-3xl bg-warning px-6 py-6 text-warning-foreground'
              : 'rounded-t-3xl bg-primary px-6 py-6 text-primary-foreground'
          }
        >
          <span className="flex size-14 items-center justify-center rounded-2xl bg-background/20">
            {escalated ? (
              <TriangleAlert className="size-7" />
            ) : (
              <HeartHandshake className="size-7" />
            )}
          </span>
          <DialogHeader className="mt-4 space-y-1 text-left">
            <DialogTitle className="font-heading text-2xl font-extrabold">
              {escalated ? 'Are you still there?' : 'Daily welfare check-in'}
            </DialogTitle>
            <DialogDescription className="text-base text-current/85">
              {escalated
                ? 'We haven\u2019t heard from you. Tap below or we\u2019ll notify your emergency contact.'
                : 'Good morning, Eleanor. Please let us know you\u2019re safe today.'}
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="space-y-3 p-6">
          {!escalated && (
            <p className="text-center text-sm text-muted-foreground">
              Auto-escalates in{' '}
              <span className="font-mono font-bold text-foreground">{remaining}s</span>
            </p>
          )}
          <Button
            onClick={confirmSafe}
            className="h-16 w-full rounded-2xl bg-success text-xl font-bold text-success-foreground hover:bg-success/90"
          >
            Yes, I&apos;m safe
          </Button>
          <Button
            onClick={needHelp}
            variant="outline"
            className="h-16 w-full rounded-2xl border-2 border-destructive text-xl font-bold text-destructive hover:bg-destructive/10"
          >
            <PhoneCall className="mr-2 size-6" /> I need help
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
