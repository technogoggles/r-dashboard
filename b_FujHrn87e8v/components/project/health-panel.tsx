import { Card, CardContent } from "@/components/ui/card"
import { ProjectDetail } from "@/lib/project-data"
import { TrendingDown, TrendingUp } from "lucide-react"

interface HealthPanelProps {
  project: ProjectDetail
}

export function HealthPanel({ project }: HealthPanelProps) {
  const spentPercent = (project.spentToDate / project.totalAward) * 100
  const committedPercent = (project.committed / project.totalAward) * 100
  const isUnderspend = project.forecastAtEnd > 0

  return (
    <Card className="border-border">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-8">
          {/* Progress visualization */}
          <div className="flex-1 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-muted-foreground">Budget utilisation</span>
              <span className="text-sm text-muted-foreground">
                {formatCurrency(project.spentToDate + project.committed)} of {formatCurrency(project.totalAward)}
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-4 bg-muted rounded-full overflow-hidden flex">
              <div
                className="bg-primary h-full transition-all"
                style={{ width: `${spentPercent}%` }}
              />
              <div
                className="bg-primary/40 h-full transition-all"
                style={{ width: `${committedPercent}%` }}
              />
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary" />
                <span className="text-muted-foreground">Spent</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary/40" />
                <span className="text-muted-foreground">Committed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-muted" />
                <span className="text-muted-foreground">Remaining</span>
              </div>
            </div>
          </div>

          {/* Key metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-6 lg:gap-8">
            <MetricBox
              label="Spent to date"
              value={formatCurrency(project.spentToDate)}
            />
            <MetricBox
              label="Committed"
              value={formatCurrency(project.committed)}
            />
            <MetricBox
              label="Remaining"
              value={formatCurrency(project.remainingAvailable)}
              highlight
            />
            <MetricBox
              label="Forecast at end"
              value={formatCurrency(project.forecastAtEnd)}
              suffix={isUnderspend ? "underspend" : "overspend"}
              trend={isUnderspend ? "down" : "up"}
            />
          </div>
        </div>

        {/* Secondary metrics */}
        <div className="mt-6 pt-6 border-t border-border flex flex-wrap gap-8 text-sm">
          <div>
            <span className="text-muted-foreground">Total award</span>
            <span className="ml-2 font-medium text-foreground">{formatCurrency(project.totalAward)}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Monthly burn rate</span>
            <span className="ml-2 font-medium text-foreground">{formatCurrency(project.burnRate)}/month</span>
          </div>
          <div>
            <span className="text-muted-foreground">Runway at current spend</span>
            <span className="ml-2 font-medium text-foreground">{project.runwayMonths} months</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function MetricBox({
  label,
  value,
  suffix,
  trend,
  highlight
}: {
  label: string
  value: string
  suffix?: string
  trend?: "up" | "down"
  highlight?: boolean
}) {
  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={`text-xl font-semibold ${highlight ? "text-primary" : "text-foreground"}`}>
        {value}
      </p>
      {suffix && (
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          {trend === "down" && <TrendingDown className="h-3 w-3 text-amber-600" />}
          {trend === "up" && <TrendingUp className="h-3 w-3 text-red-600" />}
          {suffix}
        </p>
      )}
    </div>
  )
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}
