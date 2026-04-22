"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, AlertTriangle, ArrowRight } from "lucide-react"
import type { Project } from "@/lib/data"

interface AttentionSectionProps {
  projects: Project[]
}

export function AttentionSection({ projects }: AttentionSectionProps) {
  if (projects.length === 0) {
    return (
      <Card className="border-0 shadow-sm bg-emerald-50">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-emerald-100">
              <svg className="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-emerald-900">No urgent actions today</p>
              <p className="text-sm text-emerald-700">All projects are either on track or under routine monitoring.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-red-500" />
          What needs your attention
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`p-4 rounded-lg border-l-4 ${
              project.status === "action-needed"
                ? "bg-red-50 border-red-500"
                : "bg-orange-50 border-orange-500"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {project.status === "action-needed" ? (
                    <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-orange-600 flex-shrink-0" />
                  )}
                  <span className="font-medium text-foreground truncate">{project.title}</span>
                  <span className="text-sm text-muted-foreground flex-shrink-0">{project.code}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {project.statusSummary.split(":").slice(1).join(":").trim()}
                </p>
                {project.alerts.length > 0 && (
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {project.alerts.slice(0, 2).map((alert, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                        {alert}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <Button variant="ghost" size="sm" className="flex-shrink-0 text-muted-foreground hover:text-foreground">
                View details
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
