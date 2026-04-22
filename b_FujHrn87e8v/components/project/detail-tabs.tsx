"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Receipt, CheckSquare, TableIcon, History } from "lucide-react"

export function DetailTabs() {
  return (
    <div className="border-t border-border pt-8 mt-8">
      <h2 className="text-lg font-semibold text-foreground mb-4">Detail on demand</h2>
      <Tabs defaultValue="transactions" className="w-full">
        <TabsList className="w-full justify-start h-auto flex-wrap gap-2 bg-transparent p-0">
          <TabsTrigger value="transactions" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Receipt className="h-4 w-4" />
            Transactions
          </TabsTrigger>
          <TabsTrigger value="documents" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <FileText className="h-4 w-4" />
            Documents
          </TabsTrigger>
          <TabsTrigger value="approvals" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <CheckSquare className="h-4 w-4" />
            Approvals
          </TabsTrigger>
          <TabsTrigger value="finance" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <TableIcon className="h-4 w-4" />
            Full finance detail
          </TabsTrigger>
          <TabsTrigger value="audit" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <History className="h-4 w-4" />
            Audit history
          </TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground">Transaction listing would appear here, showing individual expenditure items with dates, amounts, and categories.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground">Project documents including award letter, funder terms, and submitted reports.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approvals" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground">Pending and completed approvals for budget changes, extensions, and expenditure requests.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="finance" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground">Full financial breakdown with ledger codes, task numbers, and detailed budget lines.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground">Complete audit trail of changes, approvals, and system events.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
