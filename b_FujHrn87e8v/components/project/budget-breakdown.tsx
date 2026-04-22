import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectDetail, StatusLevel } from "@/lib/project-data"
import { CheckCircle2, AlertTriangle, AlertCircle } from "lucide-react"

const statusIcons: Record<StatusLevel, { icon: typeof CheckCircle2; className: string }> = {
  healthy: { icon: CheckCircle2, className: "text-emerald-600" },
  watch: { icon: AlertTriangle, className: "text-amber-600" },
  "at-risk": { icon: AlertCircle, className: "text-red-600" },
  "action-needed": { icon: AlertCircle, className: "text-red-600" }
}

interface BudgetBreakdownProps {
  categories: ProjectDetail["budgetCategories"]
}

export function BudgetBreakdown({ categories }: BudgetBreakdownProps) {
  return (
    <Card className="border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Budget by category</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {categories.map((category) => {
            const spentPercent = (category.spent / category.budget) * 100
            const committedPercent = (category.committed / category.budget) * 100
            const { icon: Icon, className } = statusIcons[category.status]

            return (
              <div key={category.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${className}`} />
                    <span className="font-medium text-foreground">{category.name}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {formatCurrency(category.spent + category.committed)} of {formatCurrency(category.budget)}
                  </div>
                </div>

                <div className="h-2 bg-muted rounded-full overflow-hidden flex">
                  <div
                    className="bg-primary h-full transition-all"
                    style={{ width: `${Math.min(spentPercent, 100)}%` }}
                  />
                  <div
                    className="bg-primary/40 h-full transition-all"
                    style={{ width: `${Math.min(committedPercent, 100 - spentPercent)}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex gap-4 text-muted-foreground">
                    <span>Spent: {formatCurrency(category.spent)}</span>
                    <span>Committed: {formatCurrency(category.committed)}</span>
                    <span>Remaining: {formatCurrency(category.budget - category.spent - category.committed)}</span>
                  </div>
                  {category.note && (
                    <span className="text-muted-foreground italic">{category.note}</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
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
