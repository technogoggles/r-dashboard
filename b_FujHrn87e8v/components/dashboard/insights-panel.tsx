"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb } from "lucide-react"
import type { Project } from "@/lib/data"
import { differenceInDays } from "date-fns"

interface InsightsPanelProps {
  projects: Project[]
}

export function InsightsPanel({ projects }: InsightsPanelProps) {
  const insights = generateInsights(projects)

  return (
    <Card className="border-0 shadow-sm bg-slate-50">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          Key Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {insights.map((insight, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0 mt-1.5" />
              {insight}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function generateInsights(projects: Project[]): string[] {
  const insights: string[] = []

  // Deadlines in next 14 days
  const upcomingDeadlines = projects.filter(p => {
    if (!p.nextDeadline) return false
    const days = differenceInDays(new Date(p.nextDeadline.date), new Date())
    return days >= 0 && days <= 14
  })
  if (upcomingDeadlines.length > 0) {
    insights.push(
      `${upcomingDeadlines.length} project${upcomingDeadlines.length > 1 ? "s have" : " has"} deadlines in the next 2 weeks.`
    )
  }

  // At risk / action needed
  const needsAttention = projects.filter(p => p.status === "at-risk" || p.status === "action-needed")
  if (needsAttention.length > 0) {
    insights.push(
      `${needsAttention.length} project${needsAttention.length > 1 ? "s" : ""} ${needsAttention.length > 1 ? "require" : "requires"} attention or ${needsAttention.length > 1 ? "are" : "is"} at risk.`
    )
  }

  // Projects ending soon
  const endingSoon = projects.filter(p => {
    const days = differenceInDays(new Date(p.endDate), new Date())
    return days >= 0 && days <= 90
  })
  if (endingSoon.length > 0) {
    insights.push(
      `${endingSoon.length} project${endingSoon.length > 1 ? "s" : ""} ${endingSoon.length > 1 ? "end" : "ends"} within the next 3 months.`
    )
  }

  // Healthy projects
  const onTrack = projects.filter(p => p.status === "on-track")
  if (onTrack.length > projects.length / 2) {
    insights.push(
      `${onTrack.length} of ${projects.length} projects are on track with no issues flagged.`
    )
  }

  // Projects being watched
  const watching = projects.filter(p => p.status === "watch")
  if (watching.length > 0) {
    insights.push(
      `${watching.length} project${watching.length > 1 ? "s are" : " is"} under routine monitoring.`
    )
  }

  return insights.slice(0, 4)
}
