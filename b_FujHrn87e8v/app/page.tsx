import { projects, getStatusCounts, getUpcomingDeadlines, getProjectsNeedingAttention } from "@/lib/data"
import { SummaryCards } from "@/components/dashboard/summary-cards"
import { AttentionSection } from "@/components/dashboard/attention-section"
import { ProjectList } from "@/components/dashboard/project-list"
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines"
import { InsightsPanel } from "@/components/dashboard/insights-panel"
import { format } from "date-fns"

export default function DashboardPage() {
  const counts = getStatusCounts()
  const deadlines = getUpcomingDeadlines()
  const needsAttention = getProjectsNeedingAttention()

  const today = format(new Date(), "EEEE, d MMMM yyyy")

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b">
        <div className="container max-w-6xl py-6">
          <p className="text-sm text-muted-foreground mb-1">{today}</p>
          <h1 className="text-2xl font-semibold text-foreground">Good morning, Sarah</h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s your research portfolio briefing.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-6xl py-6 space-y-6">
        {/* Summary Cards */}
        <SummaryCards counts={counts} />

        {/* Two column layout for attention + sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-6">
            {/* What needs attention */}
            <AttentionSection projects={needsAttention} />

            {/* All projects */}
            <ProjectList projects={projects} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <UpcomingDeadlines deadlines={deadlines} />
            <InsightsPanel projects={projects} />
          </div>
        </div>
      </main>
    </div>
  )
}
