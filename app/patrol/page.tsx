import { PatrolTracker } from '@/components/patrol-tracker'
import { ResidentShell } from '@/components/resident-shell'
import { SosButton } from '@/components/sos-button'

export default function PatrolPage() {
  return (
    <ResidentShell title="Patrol & watch" subtitle="Neighbourhood watch shifts">
      <PatrolTracker />
      <SosButton variant="floating" />
    </ResidentShell>
  )
}
