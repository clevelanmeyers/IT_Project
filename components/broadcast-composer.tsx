'use client'

import { useState } from 'react'
import { Radio, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ALERT_META, type AlertCategory } from '@/lib/data'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

const CATEGORIES = Object.keys(ALERT_META) as AlertCategory[]

export function BroadcastComposer() {
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState<AlertCategory>('safety')
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')

  function send() {
    if (!title.trim() || !message.trim()) {
      toast.error('Add a title and message before broadcasting.')
      return
    }
    setOpen(false)
    toast.success('Broadcast sent to 4,812 residents', {
      description: `${ALERT_META[category].label}: ${title}`,
    })
    setTitle('')
    setMessage('')
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button className="h-11 gap-2 rounded-xl font-bold">
            <Radio className="size-4" />
            Broadcast alert
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Broadcast municipal alert</DialogTitle>
          <DialogDescription>
            This message is pushed to every subscribed resident device in the district.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="mb-2 block text-sm font-semibold">Category</Label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => {
                const meta = ALERT_META[c]
                const on = category === c
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={cn(
                      'rounded-full border px-3 py-2 text-sm font-semibold transition-colors',
                      on
                        ? 'border-transparent text-background'
                        : 'border-border bg-card text-muted-foreground hover:bg-accent',
                    )}
                    style={on ? { backgroundColor: meta.color } : undefined}
                  >
                    {meta.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <Label htmlFor="b-title" className="mb-2 block text-sm font-semibold">
              Title
            </Label>
            <Input
              id="b-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Water main break on 5th Ave"
              className="h-11"
            />
          </div>

          <div>
            <Label htmlFor="b-message" className="mb-2 block text-sm font-semibold">
              Message
            </Label>
            <Textarea
              id="b-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe the situation and any action residents should take."
              className="min-h-28 resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)} className="rounded-xl">
            Cancel
          </Button>
          <Button onClick={send} className="gap-2 rounded-xl font-bold">
            <Send className="size-4" />
            Send broadcast
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
