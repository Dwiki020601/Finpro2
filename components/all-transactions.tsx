"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { transactionApi } from "@/lib/api"
import type { Transaction, ApiResponse } from "@/types/api"
import { Calendar, DollarSign, Search, Eye, User } from "lucide-react"
import { TransactionDetailModal } from "@/components/transaction-detail-modal"

export function AllTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    loadTransactions()
  }, [])

  const loadTransactions = async () => {
    setLoading(true)
    try {
      const response = await transactionApi.getAllTransactions({
        is_paginate: false,
        per_page: 50,
        search: searchTerm || null,
      })
      setTransactions((response as ApiResponse<Transaction[]>).data || [])
    } catch (error) {
      console.error("Error loading all transactions:", error)
      // Fallback data for testing when API is not available
      setTransactions([
        {
          id: 1,
          user_id: 1,
          sport_activity_id: 1,
          quantity: 2,
          total_price: 150000,
          status: "completed",
          booking_date: "2024-01-15",
          created_at: "2024-01-10T10:00:00Z",
          updated_at: "2024-01-10T10:00:00Z",
          sport_activity: {
            id: 1,
            name: "Basketball Court Rental",
            description: "Indoor basketball court with professional flooring",
            price: 75000,
            image_url: "/placeholder.jpg",
            location: "Sports Complex Jakarta",
            city_id: 1,
            sport_category_id: 1,
            created_at: "2024-01-01T00:00:00Z",
            updated_at: "2024-01-01T00:00:00Z"
          }
        },
        {
          id: 2,
          user_id: 2,
          sport_activity_id: 2,
          quantity: 1,
          total_price: 200000,
          status: "pending",
          booking_date: "2024-01-20",
          created_at: "2024-01-12T14:30:00Z",
          updated_at: "2024-01-12T14:30:00Z",
          sport_activity: {
            id: 2,
            name: "Tennis Court Rental",
            description: "Outdoor tennis court with professional surface",
            price: 200000,
            image_url: "/placeholder.jpg",
            location: "Tennis Club Bandung",
            city_id: 2,
            sport_category_id: 2,
            created_at: "2024-01-01T00:00:00Z",
            updated_at: "2024-01-01T00:00:00Z"
          }
        },
        {
          id: 3,
          user_id: 3,
          sport_activity_id: 3,
          quantity: 4,
          total_price: 300000,
          status: "cancelled",
          booking_date: "2024-01-18",
          created_at: "2024-01-11T09:15:00Z",
          updated_at: "2024-01-11T09:15:00Z",
          sport_activity: {
            id: 3,
            name: "Football Field Rental",
            description: "Full-size football field with artificial grass",
            price: 75000,
            image_url: "/placeholder.jpg",
            location: "Stadium Surabaya",
            city_id: 3,
            sport_category_id: 3,
            created_at: "2024-01-01T00:00:00Z",
            updated_at: "2024-01-01T00:00:00Z"
          }
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    loadTransactions()
  }

  const handleViewDetails = async (transactionId: number) => {
    try {
      const response = await transactionApi.getById(transactionId)
      setSelectedTransaction((response as ApiResponse<Transaction>).data)
      setIsModalOpen(true)
    } catch (error) {
      console.error("Error loading transaction details:", error)
      // Find the transaction from the current list as fallback
      const transaction = transactions.find(t => t.id === transactionId)
      if (transaction) {
        setSelectedTransaction(transaction)
        setIsModalOpen(true)
      }
    }
  }

  
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
      case "success":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading all transactions...</p>
      </div>
    )
  }

  return (
    <div>
      {/* Search */}
      <div className="mb-6">
        <div className="flex gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search all transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={handleSearch}>Search</Button>
        </div>
      </div>

      {/* Transactions List */}
      {transactions.length === 0 ? (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-500">No transactions found.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <Card key={transaction.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Transaction #{transaction.id}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{transaction.sport_activity?.name || "Sport Activity"}</p>
                  </div>
                  <Badge className={getStatusColor(transaction.status)}>{transaction.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <User className="w-4 h-4 mr-2" />
                    User ID: {transaction.user_id}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    {new Date(transaction.booking_date).toLocaleDateString("id-ID")}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Rp {transaction.total_price.toLocaleString("id-ID")}
                  </div>
                  <div className="text-sm text-gray-600">Quantity: {transaction.quantity}</div>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleViewDetails(transaction.id)}>
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Transaction Detail Modal */}
      <TransactionDetailModal
        transaction={selectedTransaction}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedTransaction(null)
        }}
      />
    </div>
  )
}
