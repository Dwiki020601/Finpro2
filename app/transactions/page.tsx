import { Header } from "@/components/header"
import { TransactionTabs } from "@/components/transaction-tabs"
import { Footer } from "@/components/footer"
import ProtectedRoute from "@/components/ProtectedRoute"

export default function TransactionsPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Transaction Management</h1>
            <p className="text-gray-600">View and manage your sports activity reservations</p>
          </div>
          <TransactionTabs />
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  )
}
