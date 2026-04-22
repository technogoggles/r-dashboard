"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  AlertCircle,
  ChevronRight,
  Calendar,
  Building2,
} from "lucide-react"
import type { Project, ProjectStatus } from "@/lib/data"
import { formatDistanceToNow, format } from "date-fns"
import Link from "next/link"

interface ProjectListProps {
  projects: Project[]
}

const statusConfig: Record<ProjectStatus, { label: string; icon: typeof CheckCircle2; color: string; bg: string }> = {
  "on-track": {
    label: "On Track",
    icon: CheckCircle2,
    color: "text-emerald-700",
    bg: "bg-emerald-100",
  },
  "watch": {
    label: "Watch",
    icon: Clock,
    color: "text-amber-700",
    bg: "bg-amber-100",
  },
  "at-risk": {
    label: "At Risk",
    icon: AlertTriangle,
    color: "text-orange-700",
    bg: "bg-orange-100",
  },
  "action-needed": {
    label: "Action Needed",
    icon: AlertCircle,
    color: "text-red-700",
    bg: "bg-red-100",
  },
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  const config = statusConfig[status]
  const Icon = config.icon
  return (
    <Badge variant="secondary" className={`${config.bg} ${config.color} border-0 font-medium`}>
      <Icon className="h-3.5 w-3.5 mr-1" />
      {config.label}
    </Badge>
  )
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

type FilterStatus = "all" | ProjectStatus

export function ProjectList({ projects }: ProjectListProps) {
  const [filter, setFilter] = useState<FilterStatus>("all")

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.status === filter)

  const filters: { value: FilterStatus; label: string }[] = [
    { value: "all", label: "All projects" },
    { value: "action-needed", label: "Action needed" },
    { value: "at-risk", label: "At risk" },
    { value: "watch", label: "Watch" },
    { value: "on-track", label: "On track" },
  ]

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <CardTitle className="text-lg font-semibold">All Projects</CardTitle>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <Button
                key={f.value}
                variant={filter === f.value ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(f.value)}
                className="text-sm"
              >
                {f.label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          {filteredProjects.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              No projects match this filter.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const remaining = project.totalBudget - project.spent - project.committed
  const endDate = new Date(project.endDate)
  const timeRemaining = formatDistanceToNow(endDate, { addSuffix: false })

  return (
    <Link href={`/project/${project.id}`} className="block group p-4 rounded-lg border border-border hover:border-muted-foreground/30 hover:bg-muted/30 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Header row */}
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <StatusBadge status={project.status} />
            <span className="text-sm text-muted-foreground">{project.code}</span>
          </div>
          
          {/* Title and summary */}
          <h3 className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            {project.statusSummary}
          </p>

          {/* Metadata row */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" />
              {project.funder}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              Ends {format(endDate, "MMM yyyy")} ({timeRemaining} left)
            </span>
            <span>
              {formatCurrency(remaining)} remaining of {formatCurrency(project.totalBudget)}
            </span>
          </div>

          {/* Next deadline if exists */}
          {project.nextDeadline && (
            <div className="mt-3 text-sm">
              <span className="text-muted-foreground">Next: </span>
              <span className="font-medium">{project.nextDeadline.type}</span>
              <span className="text-muted-foreground"> — {format(new Date(project.nextDeadline.date), "d MMM yyyy")}</span>
            </div>
          )}
        </div>

        {/* Action button */}
        <Button variant="ghost" size="sm" className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          View details
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </Link>
  )
}
