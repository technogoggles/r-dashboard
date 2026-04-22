import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ProjectDetail, StatusLevel } from "@/lib/project-data"
import { ArrowLeft, Download, FileText, MessageSquare, Users } from "lucide-react"
import Link from "next/link"

const statusConfig: Record<StatusLevel, { label: string; className: string }> = {
  healthy: { label: "On Track", className: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  watch: { label: "Watch", className: "bg-amber-100 text-amber-800 border-amber-200" },
  "at-risk": { label: "At Risk", className: "bg-red-100 text-red-800 border-red-200" },
  "action-needed": { label: "Action Needed", className: "bg-red-100 text-red-800 border-red-200" }
}

interface ProjectHeaderProps {
  project: ProjectDetail
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
  const statusStyle = statusConfig[project.status]

  return (
    <header className="border-b border-border bg-card">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link href="/" className="flex items-center gap-1 hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold text-foreground">{project.title}</h1>
              <Badge variant="outline" className={statusStyle.className}>
                {statusStyle.label}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{project.grantCode}</span>
              <span>{project.funder}</span>
              <span>{project.pi}</span>
              <span>{formatDate(project.startDate)} – {formatDate(project.endDate)}</span>
            </div>

            <p className="text-base text-foreground max-w-2xl leading-relaxed">
              {project.statusSummary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <FileText className="h-4 w-4" />
              Report requirements
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Contact support
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Download summary
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Users className="h-4 w-4" />
              Team costs
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  })
}
