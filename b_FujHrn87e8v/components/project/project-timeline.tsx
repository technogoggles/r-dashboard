import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectDetail } from "@/lib/project-data"
import { Calendar, Flag, Clock, CheckCircle2 } from "lucide-react"

const typeConfig: Record<string, { icon: typeof Calendar; className: string }> = {
  deadline: { icon: Flag, className: "text-red-600 bg-red-100" },
  review: { icon: Calendar, className: "text-blue-600 bg-blue-100" },
  milestone: { icon: Clock, className: "text-amber-600 bg-amber-100" },
  end: { icon: CheckCircle2, className: "text-emerald-600 bg-emerald-100" }
}

interface ProjectTimelineProps {
  keyDates: ProjectDetail["keyDates"]
}

export function ProjectTimeline({ keyDates }: ProjectTimelineProps) {
  return (
    <Card className="border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Key dates</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {keyDates.map((date, index) => {
            const config = typeConfig[date.type]
            const Icon = config.icon
            const isUrgent = date.daysAway <= 30

            return (
              <div key={index} className="flex items-start gap-4">
                <div className={`p-2 rounded-lg ${config.className.split(" ")[1]}`}>
                  <Icon className={`h-4 w-4 ${config.className.split(" ")[0]}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground">{date.label}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(date.date)}
                  </p>
                </div>
                <div className={`text-sm font-medium ${isUrgent ? "text-red-600" : "text-muted-foreground"}`}>
                  {date.daysAway === 0
                    ? "Today"
                    : date.daysAway === 1
                      ? "Tomorrow"
                      : `${date.daysAway} days`}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  })
}
