import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectDetail, AlertSeverity } from "@/lib/project-data"
import { AlertCircle, AlertTriangle, Info, ChevronRight } from "lucide-react"

const severityConfig: Record<AlertSeverity, { icon: typeof AlertCircle; className: string; bg: string }> = {
  high: { icon: AlertCircle, className: "text-red-600", bg: "bg-red-50" },
  medium: { icon: AlertTriangle, className: "text-amber-600", bg: "bg-amber-50" },
  low: { icon: Info, className: "text-blue-600", bg: "bg-blue-50" }
}

interface AlertsSectionProps {
  alerts: ProjectDetail["alerts"]
}

export function AlertsSection({ alerts }: AlertsSectionProps) {
  if (alerts.length === 0) return null

  const sortedAlerts = [...alerts].sort((a, b) => {
    const order: Record<AlertSeverity, number> = { high: 0, medium: 1, low: 2 }
    return order[a.severity] - order[b.severity]
  })

  return (
    <Card className="border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-600" />
          Attention needed
          <span className="text-sm font-normal text-muted-foreground">({alerts.length} items)</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {sortedAlerts.map((alert) => {
          const config = severityConfig[alert.severity]
          const Icon = config.icon

          return (
            <div
              key={alert.id}
              className={`p-4 rounded-lg ${config.bg} border border-transparent`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`h-5 w-5 mt-0.5 flex-shrink-0 ${config.className}`} />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground">{alert.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                  <p className="text-sm text-muted-foreground mt-2 italic">
                    Why this matters: {alert.whyItMatters}
                  </p>
                  <Button
                    variant="link"
                    size="sm"
                    className="px-0 h-auto mt-2 text-primary"
                  >
                    {alert.actionLabel}
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
