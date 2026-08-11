import { ReportForm } from '@/components/report-form'
import { ResidentShell } from '@/components/resident-shell'

export default function ReportPage() {
  return (
    <ResidentShell title="Report a tip" subtitle="Anonymous & confidential">
      <ReportForm />
    </ResidentShell>
  )
}
