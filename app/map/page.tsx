import { IncidentMapView } from '@/components/incident-map-view'
import { ResidentShell } from '@/components/resident-shell'
import { SosButton } from '@/components/sos-button'

export default function MapPage() {
  return (
    <ResidentShell title="Incident map" subtitle="Real-time reports near you">
      <IncidentMapView />
      <SosButton variant="floating" />
    </ResidentShell>
  )
}
