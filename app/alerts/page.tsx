import { AlertsFeed } from '@/components/alerts-feed'
import { ResidentShell } from '@/components/resident-shell'
import { SosButton } from '@/components/sos-button'

export default function AlertsPage() {
  return (
    <ResidentShell title="Alerts" subtitle="Power, water & ward updates">
      <AlertsFeed />
      <SosButton variant="floating" />
    </ResidentShell>
  )
}
