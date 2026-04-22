import { ProjectHeader } from "@/components/project/project-header"
import { HealthPanel } from "@/components/project/health-panel"
import { AlertsSection } from "@/components/project/alerts-section"
import { SpendChart } from "@/components/project/spend-chart"
import { BudgetBreakdown } from "@/components/project/budget-breakdown"
import { ProjectTimeline } from "@/components/project/project-timeline"
import { TeamSection } from "@/components/project/team-section"
import { Recommendations } from "@/components/project/recommendations"
import { DetailTabs } from "@/components/project/detail-tabs"
import { sampleProject } from "@/lib/project-data"

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  // In a real app, fetch project by id
  const project = sampleProject

  return (
    <div className="min-h-screen bg-background">
      <ProjectHeader project={project} />

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Primary health summary */}
        <HealthPanel project={project} />

        {/* Alerts - most important section */}
        <AlertsSection alerts={project.alerts} />

        {/* Two column layout for charts and sidebar */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Spend vs plan chart */}
            <SpendChart
              spendData={project.spendData}
              spendInsight={project.spendInsight}
            />

            {/* Budget breakdown */}
            <BudgetBreakdown categories={project.budgetCategories} />

            {/* Team */}
            <TeamSection team={project.team} />
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Key dates */}
            <ProjectTimeline keyDates={project.keyDates} />

            {/* Recommendations */}
            <Recommendations recommendations={project.recommendations} />
          </div>
        </div>

        {/* Detail tabs at the bottom */}
        <DetailTabs />
      </main>
    </div>
  )
}
