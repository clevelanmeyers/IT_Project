'use client'

import {
  Camera,
  CheckCircle2,
  Circle,
  Mic,
  ShieldOff,
  Square,
  Trash2,
} from 'lucide-react'
import { useRef, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { INCIDENT_META, type IncidentType } from '@/lib/data'
import { cn } from '@/lib/utils'

const TYPES = Object.keys(INCIDENT_META) as IncidentType[]

export function ReportForm() {
  const [type, setType] = useState<IncidentType | null>(null)
  const [details, setDetails] = useState('')
  const [anonymous, setAnonymous] = useState(true)
  const [photos, setPhotos] = useState<string[]>([])
  const [recording, setRecording] = useState(false)
  const [recSecs, setRecSecs] = useState(0)
  const [hasVoice, setHasVoice] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const recTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    const urls = files.slice(0, 4 - photos.length).map((f) => URL.createObjectURL(f))
    setPhotos((p) => [...p, ...urls])
    e.target.value = ''
  }

  function toggleRecord() {
    if (recording) {
      if (recTimer.current) clearInterval(recTimer.current)
      setRecording(false)
      setHasVoice(true)
    } else {
      setRecSecs(0)
      setRecording(true)
      recTimer.current = setInterval(() => setRecSecs((s) => s + 1), 1000)
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!type) {
      toast.error('Please choose an incident type')
      return
    }
    setSubmitted(true)
    toast.success('Report submitted', {
      description: anonymous
        ? 'Sent anonymously — your identity is not attached.'
        : 'Sent with your verified profile.',
    })
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-8 text-center">
        <span className="flex size-20 items-center justify-center rounded-full bg-success/15 text-success">
          <CheckCircle2 className="size-11" />
        </span>
        <h2 className="font-heading text-2xl font-extrabold">Report received</h2>
        <p className="max-w-sm text-pretty text-muted-foreground">
          Thank you. {anonymous ? 'Your tip was sent anonymously and ' : 'Your report '}
          has been added to the dispatch queue for review.
        </p>
        <Button
          onClick={() => {
            setSubmitted(false)
            setType(null)
            setDetails('')
            setPhotos([])
            setHasVoice(false)
          }}
          className="h-14 w-full max-w-sm rounded-2xl text-lg font-bold"
        >
          Submit another report
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4">
        <ShieldOff className="mt-0.5 size-5 shrink-0 text-primary" />
        <p className="text-sm text-pretty">
          Reports can be sent <strong>anonymously</strong>. When anonymous, no name, phone
          number, or account is linked to your tip.
        </p>
      </div>

      <fieldset>
        <legend className="mb-3 font-heading text-lg font-bold">What are you reporting?</legend>
        <div className="grid grid-cols-2 gap-3">
          {TYPES.map((t) => {
            const meta = INCIDENT_META[t]
            const on = type === t
            return (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                aria-pressed={on}
                className={cn(
                  'flex min-h-16 items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition-colors',
                  on
                    ? 'border-primary bg-primary/10'
                    : 'border-border bg-card hover:bg-accent',
                )}
              >
                <span
                  className="flex size-8 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `color-mix(in oklch, ${meta.color} 20%, transparent)` }}
                >
                  <span className="size-3 rounded-full" style={{ backgroundColor: meta.color }} />
                </span>
                <span className="font-semibold leading-tight text-pretty">{meta.label}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <div>
        <Label htmlFor="details" className="mb-2 block font-heading text-lg font-bold">
          Describe what happened
        </Label>
        <Textarea
          id="details"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Where, when, and any details that could help responders…"
          className="min-h-32 rounded-2xl text-base"
        />
      </div>

      <div>
        <p className="mb-2 font-heading text-lg font-bold">Add photos</p>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={onFiles}
        />
        <div className="flex flex-wrap gap-3">
          {photos.map((src, i) => (
            <div
              key={src}
              className="relative size-20 overflow-hidden rounded-xl border border-border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`Attached evidence ${i + 1}`} className="size-full object-cover" />
              <button
                type="button"
                onClick={() => setPhotos((p) => p.filter((_, idx) => idx !== i))}
                className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-background/90 text-destructive"
                aria-label="Remove photo"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          ))}
          {photos.length < 4 && (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex size-20 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-border text-muted-foreground hover:bg-accent"
            >
              <Camera className="size-6" />
              <span className="text-xs font-semibold">Add</span>
            </button>
          )}
        </div>
      </div>

      <div>
        <p className="mb-2 font-heading text-lg font-bold">Voice note</p>
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
          <button
            type="button"
            onClick={toggleRecord}
            aria-label={recording ? 'Stop recording' : 'Start recording'}
            className={cn(
              'flex size-14 shrink-0 items-center justify-center rounded-full text-destructive-foreground transition-colors',
              recording ? 'bg-destructive' : 'bg-destructive/90',
            )}
          >
            {recording ? <Square className="size-6 fill-current" /> : <Mic className="size-6" />}
          </button>
          <div className="min-w-0 flex-1">
            {recording ? (
              <p className="flex items-center gap-2 font-mono text-lg font-bold text-destructive">
                <Circle className="size-3 animate-pulse fill-current" />
                {String(Math.floor(recSecs / 60)).padStart(2, '0')}:
                {String(recSecs % 60).padStart(2, '0')}
              </p>
            ) : hasVoice ? (
              <div className="flex items-center gap-2">
                <p className="font-semibold text-success">Voice note attached</p>
                <button
                  type="button"
                  onClick={() => setHasVoice(false)}
                  className="text-sm font-semibold text-muted-foreground underline"
                >
                  remove
                </button>
              </div>
            ) : (
              <p className="text-muted-foreground">Tap the mic to record a voice note</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
        <div>
          <Label htmlFor="anon" className="text-base font-bold">
            Send anonymously
          </Label>
          <p className="text-sm text-muted-foreground">Recommended for sensitive tips</p>
        </div>
        <Switch id="anon" checked={anonymous} onCheckedChange={setAnonymous} />
      </div>

      <Button type="submit" className="h-16 w-full rounded-2xl text-xl font-bold">
        Submit report
      </Button>
    </form>
  )
}
