"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"
import { format, differenceInDays } from "date-fns"

interface Deadline {
  project: string
  code: string
  type: string
  date: string
  description: string
}

interface UpcomingDeadlinesProps {
  deadlines: Deadline[]
}

export function UpcomingDeadlines({ deadlines }: UpcomingDeadlinesProps) {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Calendar className="h-5 w-5 text-muted-foreground" />
          Upcoming Deadlines
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {deadlines.map((deadline, i) => {
            const daysUntil = differenceInDays(new Date(deadline.date), new Date())
            const isUrgent = daysUntil <= 14
            const isSoon = daysUntil <= 30

            return (
              <div key={i} className="flex items-start gap-3">
                <div
                  className={`text-center px-2 py-1 rounded min-w-[52px] ${
                    isUrgent
                      ? "bg-red-100 text-red-700"
                      : isSoon
                      ? "bg-amber-100 text-amber-700"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <div className="text-xs font-medium uppercase">
                    {format(new Date(deadline.date), "MMM")}
                  </div>
                  <div className="text-lg font-semibold leading-tight">
                    {format(new Date(deadline.date), "d")}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-foreground">{deadline.type}</p>
                  <p className="text-sm text-muted-foreground truncate">{deadline.project}</p>
                  <p className="text-xs text-muted-foreground">
                    {daysUntil === 0
                      ? "Today"
                      : daysUntil === 1
                      ? "Tomorrow"
                      : `In ${daysUntil} days`}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
