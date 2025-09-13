"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MyTransactions } from "@/components/my-transactions"
import { AllTransactions } from "@/components/all-transactions"

export function TransactionTabs() {
  return (
    <Tabs defaultValue="my-transactions" className="w-full">
      <TabsList className="grid w-full grid-cols-2 max-w-md">
        <TabsTrigger value="my-transactions">My Transactions</TabsTrigger>
        <TabsTrigger value="all-transactions">All Transactions</TabsTrigger>
      </TabsList>

      <TabsContent value="my-transactions" className="mt-6">
        <MyTransactions />
      </TabsContent>

      <TabsContent value="all-transactions" className="mt-6">
        <AllTransactions />
      </TabsContent>
    </Tabs>
  )
}
