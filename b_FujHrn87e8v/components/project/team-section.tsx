import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ProjectDetail } from "@/lib/project-data"
import { User, AlertTriangle } from "lucide-react"

interface TeamSectionProps {
  team: ProjectDetail["team"]
}

export function TeamSection({ team }: TeamSectionProps) {
  return (
    <Card className="border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Project team</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {team.map((member, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Funded until</p>
                  <p className="text-sm font-medium text-foreground">
                    {formatDate(member.fundedUntil)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Monthly cost</p>
                  <p className="text-sm font-medium text-foreground">
                    {formatCurrency(member.monthlyCost)}
                  </p>
                </div>
                {member.contractRisk && (
                  <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200 gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Contract ending
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  })
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}
