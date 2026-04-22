export type StatusLevel = "healthy" | "watch" | "at-risk" | "action-needed"
export type AlertSeverity = "low" | "medium" | "high"

export interface ProjectDetail {
  id: string
  title: string
  grantCode: string
  funder: string
  funderRef: string
  pi: string
  department: string
  startDate: string
  endDate: string
  status: StatusLevel
  statusSummary: string

  // Financials
  totalAward: number
  spentToDate: number
  committed: number
  remainingAvailable: number
  forecastAtEnd: number
  burnRate: number
  runwayMonths: number

  // Spend data for chart
  spendData: {
    month: string
    planned: number
    actual: number
    forecast?: number
  }[]

  // Budget breakdown
  budgetCategories: {
    name: string
    budget: number
    spent: number
    committed: number
    forecast: number
    status: StatusLevel
    note?: string
  }[]

  // Alerts
  alerts: {
    id: string
    title: string
    description: string
    whyItMatters: string
    severity: AlertSeverity
    actionLabel: string
    actionHref: string
  }[]

  // Timeline
  keyDates: {
    label: string
    date: string
    daysAway: number
    type: "deadline" | "milestone" | "end" | "review"
  }[]

  // Team
  team: {
    name: string
    role: string
    fundedUntil: string
    monthlyCost: number
    contractRisk: boolean
  }[]

  // Recommendations
  recommendations: string[]

  // AI summary for spend chart
  spendInsight: string
}

export const sampleProject: ProjectDetail = {
  id: "rg-2025-0142",
  title: "AI for Early Cancer Detection",
  grantCode: "RG-2025-0142",
  funder: "Wellcome Trust",
  funderRef: "WT-224891/Z/25",
  pi: "Professor Sarah Chen",
  department: "School of Medicine",
  startDate: "2025-01-01",
  endDate: "2027-12-31",
  status: "watch",
  statusSummary: "Project is broadly on track. Spend is slightly below planned profile and an annual report is due in 18 days.",

  totalAward: 1200000,
  spentToDate: 410000,
  committed: 120000,
  remainingAvailable: 670000,
  forecastAtEnd: 95000,
  burnRate: 38000,
  runwayMonths: 17,

  spendData: [
    { month: "Jan 25", planned: 35000, actual: 28000 },
    { month: "Feb 25", planned: 70000, actual: 58000 },
    { month: "Mar 25", planned: 110000, actual: 95000 },
    { month: "Apr 25", planned: 150000, actual: 130000 },
    { month: "May 25", planned: 195000, actual: 168000 },
    { month: "Jun 25", planned: 245000, actual: 210000 },
    { month: "Jul 25", planned: 295000, actual: 255000 },
    { month: "Aug 25", planned: 350000, actual: 305000 },
    { month: "Sep 25", planned: 405000, actual: 355000 },
    { month: "Oct 25", planned: 460000, actual: 410000 },
    { month: "Nov 25", planned: 520000, actual: null, forecast: 448000 },
    { month: "Dec 25", planned: 580000, actual: null, forecast: 486000 },
    { month: "Jan 26", planned: 640000, actual: null, forecast: 524000 },
    { month: "Feb 26", planned: 700000, actual: null, forecast: 562000 },
    { month: "Mar 26", planned: 760000, actual: null, forecast: 600000 },
  ],

  budgetCategories: [
    {
      name: "Staff Costs",
      budget: 780000,
      spent: 285000,
      committed: 95000,
      forecast: 720000,
      status: "healthy",
      note: "Recruitment slightly delayed but on track"
    },
    {
      name: "Equipment",
      budget: 150000,
      spent: 123000,
      committed: 0,
      forecast: 155000,
      status: "watch",
      note: "82% spent with 14 months remaining"
    },
    {
      name: "Travel & Conferences",
      budget: 80000,
      spent: 12000,
      committed: 5000,
      forecast: 65000,
      status: "watch",
      note: "Underspent - no conference claims yet"
    },
    {
      name: "Consumables",
      budget: 120000,
      spent: 45000,
      committed: 15000,
      forecast: 115000,
      status: "healthy"
    },
    {
      name: "Subcontracts",
      budget: 50000,
      spent: 35000,
      committed: 5000,
      forecast: 50000,
      status: "healthy"
    },
    {
      name: "Other Costs",
      budget: 20000,
      spent: 5000,
      committed: 0,
      forecast: 18000,
      status: "healthy"
    }
  ],

  alerts: [
    {
      id: "a1",
      title: "No timesheet submission from Dr James Liu",
      description: "Dr Liu has not submitted timesheets for October. This may delay salary recharges.",
      whyItMatters: "Missing timesheets can result in costs not being captured against the grant, affecting your spend tracking accuracy.",
      severity: "high",
      actionLabel: "Send reminder",
      actionHref: "#"
    },
    {
      id: "a2",
      title: "Annual funder report due in 18 days",
      description: "Wellcome Trust requires your annual progress report by 10 November 2025.",
      whyItMatters: "Late reports can affect future funding releases and your relationship with the funder.",
      severity: "medium",
      actionLabel: "View report requirements",
      actionHref: "#"
    },
    {
      id: "a3",
      title: "Equipment budget 82% used",
      description: "You have spent £123,000 of your £150,000 equipment budget with 14 months remaining.",
      whyItMatters: "If further equipment is needed, you may need to request a budget virement or additional funding.",
      severity: "medium",
      actionLabel: "Review equipment spend",
      actionHref: "#"
    },
    {
      id: "a4",
      title: "Staff spend below expected this quarter",
      description: "Staff costs are 8% below plan, likely due to the delayed start of Dr Patel.",
      whyItMatters: "Continued underspend may result in funds returned to the funder at project end.",
      severity: "low",
      actionLabel: "View staffing timeline",
      actionHref: "#"
    }
  ],

  keyDates: [
    { label: "Annual report deadline", date: "2025-11-10", daysAway: 18, type: "deadline" },
    { label: "Midpoint review meeting", date: "2026-01-15", daysAway: 84, type: "review" },
    { label: "Dr Patel contract ends", date: "2026-06-30", daysAway: 250, type: "milestone" },
    { label: "Project end date", date: "2027-12-31", daysAway: 425, type: "end" },
    { label: "Final expenditure deadline", date: "2028-01-31", daysAway: 456, type: "deadline" }
  ],

  team: [
    {
      name: "Dr Emily Rodriguez",
      role: "Senior Research Associate",
      fundedUntil: "2027-12-31",
      monthlyCost: 5800,
      contractRisk: false
    },
    {
      name: "Dr James Liu",
      role: "Postdoctoral Researcher",
      fundedUntil: "2027-06-30",
      monthlyCost: 4200,
      contractRisk: false
    },
    {
      name: "Dr Aisha Patel",
      role: "Research Associate",
      fundedUntil: "2026-06-30",
      monthlyCost: 4500,
      contractRisk: true
    },
    {
      name: "Tom Williams",
      role: "Research Assistant",
      fundedUntil: "2026-12-31",
      monthlyCost: 2800,
      contractRisk: false
    }
  ],

  recommendations: [
    "Begin preparing your annual report - Wellcome typically expects 2-3 weeks for drafting",
    "Follow up with Dr Liu regarding missing October timesheet",
    "Review equipment needs before requesting any budget virements",
    "Consider bringing forward conference attendance to utilise travel budget"
  ],

  spendInsight: "Spending has been consistently below plan for the past 3 months, largely due to Dr Patel's delayed start date. The gap is expected to narrow as the team reaches full capacity. Current trajectory suggests a modest underspend of around £95,000 at project end."
}
