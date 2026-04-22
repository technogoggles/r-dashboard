export type ProjectStatus = "on-track" | "watch" | "at-risk" | "action-needed"

export interface Project {
  id: string
  title: string
  code: string
  funder: string
  principalInvestigator: string
  startDate: string
  endDate: string
  totalBudget: number
  spent: number
  committed: number
  status: ProjectStatus
  statusSummary: string
  nextDeadline?: {
    type: string
    date: string
    description: string
  }
  alerts: string[]
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Neural Mechanisms of Decision Making",
    code: "NMZA/301",
    funder: "Wellcome Trust",
    principalInvestigator: "Prof. Sarah Chen",
    startDate: "2024-04-01",
    endDate: "2027-03-31",
    totalBudget: 892000,
    spent: 298400,
    committed: 45000,
    status: "on-track",
    statusSummary: "On track: spending is broadly in line with plan and no immediate actions are due.",
    nextDeadline: {
      type: "Annual report",
      date: "2026-06-30",
      description: "Year 2 progress report"
    },
    alerts: []
  },
  {
    id: "2",
    title: "Climate Resilience in Urban Infrastructure",
    code: "CRIU/445",
    funder: "EPSRC",
    principalInvestigator: "Dr. James Morton",
    startDate: "2023-10-01",
    endDate: "2026-09-30",
    totalBudget: 456000,
    spent: 389200,
    committed: 28000,
    status: "at-risk",
    statusSummary: "At risk: likely overspend by end of project unless equipment purchases are deferred or additional funding secured.",
    nextDeadline: {
      type: "Quarterly review",
      date: "2026-05-15",
      description: "Q2 financial review with department"
    },
    alerts: [
      "Equipment costs £34k over original estimate",
      "Current burn rate projects £52k overspend by September"
    ]
  },
  {
    id: "3",
    title: "Antimicrobial Resistance Surveillance",
    code: "AMRS/112",
    funder: "Medical Research Council",
    principalInvestigator: "Prof. David Okonkwo",
    startDate: "2024-01-01",
    endDate: "2026-06-30",
    totalBudget: 324000,
    spent: 156800,
    committed: 12000,
    status: "watch",
    statusSummary: "Watch: report due in 3 weeks and spend is slightly below expected profile. Review staffing plan.",
    nextDeadline: {
      type: "Interim report",
      date: "2026-05-12",
      description: "18-month progress report to MRC"
    },
    alerts: [
      "Report due in 20 days",
      "Underspend of £28k against plan - may indicate delayed recruitment"
    ]
  },
  {
    id: "4",
    title: "Blast Injury Studies",
    code: "KFZA/240",
    funder: "Royal British Legion",
    principalInvestigator: "Dr. Katherine Brown",
    startDate: "2024-04-01",
    endDate: "2026-12-31",
    totalBudget: 311807,
    spent: 310944,
    committed: 0,
    status: "action-needed",
    statusSummary: "Action needed: project closes in 8 months with only £863 remaining. Confirm if extension or additional funding is required to complete research objectives.",
    nextDeadline: {
      type: "Final report",
      date: "2027-01-31",
      description: "End of grant report"
    },
    alerts: [
      "Budget nearly exhausted with 8 months remaining",
      "Staff member contract ends before project close"
    ]
  },
  {
    id: "5",
    title: "Quantum Computing for Drug Discovery",
    code: "QCDD/078",
    funder: "UKRI",
    principalInvestigator: "Prof. Michael Torres",
    startDate: "2025-01-01",
    endDate: "2028-12-31",
    totalBudget: 1250000,
    spent: 142000,
    committed: 89000,
    status: "on-track",
    statusSummary: "On track: early stage project with appropriate ramp-up in spending. First milestone review in 4 months.",
    nextDeadline: {
      type: "Milestone review",
      date: "2026-08-31",
      description: "Year 1 milestone assessment"
    },
    alerts: []
  },
  {
    id: "6",
    title: "Social Determinants of Health Inequalities",
    code: "SDHI/334",
    funder: "NIHR",
    principalInvestigator: "Dr. Emma Richardson",
    startDate: "2023-07-01",
    endDate: "2026-06-30",
    totalBudget: 567000,
    spent: 412300,
    committed: 67000,
    status: "watch",
    statusSummary: "Watch: spending on track but two team members' contracts end before project completion. Renewal decisions needed.",
    nextDeadline: {
      type: "Contract renewal",
      date: "2026-05-31",
      description: "Research Associate contracts expire"
    },
    alerts: [
      "2 staff contracts ending in 39 days"
    ]
  },
  {
    id: "7",
    title: "Marine Biodiversity Monitoring",
    code: "MBDM/221",
    funder: "NERC",
    principalInvestigator: "Prof. Rachel Adams",
    startDate: "2024-09-01",
    endDate: "2027-08-31",
    totalBudget: 478000,
    spent: 89400,
    committed: 34000,
    status: "on-track",
    statusSummary: "On track: spending aligned with plan. Field season equipment procurement on schedule.",
    alerts: []
  },
  {
    id: "8",
    title: "AI Ethics in Healthcare Settings",
    code: "AIEH/156",
    funder: "Leverhulme Trust",
    principalInvestigator: "Dr. Priya Sharma",
    startDate: "2025-03-01",
    endDate: "2027-02-28",
    totalBudget: 198000,
    spent: 18200,
    committed: 8500,
    status: "on-track",
    statusSummary: "On track: new project in set-up phase. Initial recruitment complete.",
    nextDeadline: {
      type: "Ethics approval",
      date: "2026-05-30",
      description: "NHS ethics committee review"
    },
    alerts: []
  },
  {
    id: "9",
    title: "Renewable Energy Storage Solutions",
    code: "RESS/089",
    funder: "Innovate UK",
    principalInvestigator: "Dr. Thomas Wright",
    startDate: "2024-06-01",
    endDate: "2026-05-31",
    totalBudget: 385000,
    spent: 298700,
    committed: 42000,
    status: "action-needed",
    statusSummary: "Action needed: project closes in 5 weeks with outstanding compliance requirements and final report preparation needed.",
    nextDeadline: {
      type: "Project closure",
      date: "2026-05-31",
      description: "Final deliverables and financial reconciliation"
    },
    alerts: [
      "Project ends in 39 days",
      "Final report template not yet started",
      "Outstanding invoice reconciliation required"
    ]
  },
  {
    id: "10",
    title: "Childhood Language Development",
    code: "CLDV/445",
    funder: "British Academy",
    principalInvestigator: "Dr. Louise Martinez",
    startDate: "2024-02-01",
    endDate: "2026-07-31",
    totalBudget: 145000,
    spent: 78400,
    committed: 15000,
    status: "watch",
    statusSummary: "Watch: travel budget significantly underspent. Conference attendance planned for Q3 may not fully utilise allocation.",
    nextDeadline: {
      type: "Annual report",
      date: "2026-07-15",
      description: "Year 2 report to British Academy"
    },
    alerts: [
      "Travel underspend of £12k - may need reallocation request"
    ]
  },
  {
    id: "11",
    title: "Structural Biology of Viral Proteins",
    code: "SBVP/667",
    funder: "Wellcome Trust",
    principalInvestigator: "Prof. Alan Foster",
    startDate: "2023-01-01",
    endDate: "2026-12-31",
    totalBudget: 945000,
    spent: 712000,
    committed: 98000,
    status: "on-track",
    statusSummary: "On track: mature project performing well. Final phase planning underway.",
    nextDeadline: {
      type: "Final year review",
      date: "2026-09-01",
      description: "Year 4 progress review"
    },
    alerts: []
  },
  {
    id: "12",
    title: "Digital Heritage Preservation",
    code: "DHPR/223",
    funder: "Arts Council England",
    principalInvestigator: "Dr. Catherine Hughes",
    startDate: "2025-01-01",
    endDate: "2026-12-31",
    totalBudget: 89000,
    spent: 12300,
    committed: 5000,
    status: "watch",
    statusSummary: "Watch: spending below profile in early months. Recruitment delayed - monitor closely.",
    nextDeadline: {
      type: "Recruitment",
      date: "2026-05-15",
      description: "Research assistant start date"
    },
    alerts: [
      "Underspend of £8k against quarter plan"
    ]
  }
]

export function getStatusCounts() {
  return {
    total: projects.length,
    onTrack: projects.filter(p => p.status === "on-track").length,
    watch: projects.filter(p => p.status === "watch").length,
    atRisk: projects.filter(p => p.status === "at-risk").length,
    actionNeeded: projects.filter(p => p.status === "action-needed").length,
  }
}

export function getUpcomingDeadlines() {
  return projects
    .filter(p => p.nextDeadline)
    .map(p => ({
      project: p.title,
      code: p.code,
      ...p.nextDeadline!
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5)
}

export function getProjectsNeedingAttention() {
  return projects.filter(p => p.status === "action-needed" || p.status === "at-risk")
}
