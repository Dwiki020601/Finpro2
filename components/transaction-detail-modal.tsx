"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Transaction } from "@/types/api"
import { Calendar, DollarSign, User, MapPin, Clock } from "lucide-react"

interface TransactionDetailModalProps {
  transaction: Transaction | null
  isOpen: boolean
  onClose: () => void
}

export function TransactionDetailModal({ transaction, isOpen, onClose }: TransactionDetailModalProps) {
  if (!transaction) return null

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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex justify-between items-start">
            <DialogTitle className="text-xl">Transaction Details</DialogTitle>
            <Badge className={getStatusColor(transaction.status)}>{transaction.status}</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Transaction Info */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Transaction Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center text-sm">
                <span className="font-medium w-24">ID:</span>
                <span>#{transaction.id}</span>
              </div>
              <div className="flex items-center text-sm">
                <User className="w-4 h-4 mr-2" />
                <span className="font-medium w-20">User ID:</span>
                <span>{transaction.user_id}</span>
              </div>
              <div className="flex items-center text-sm">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="font-medium w-20">Booking:</span>
                <span>{new Date(transaction.booking_date).toLocaleDateString("id-ID")}</span>
              </div>
              <div className="flex items-center text-sm">
                <Clock className="w-4 h-4 mr-2" />
                <span className="font-medium w-20">Created:</span>
                <span>{new Date(transaction.created_at).toLocaleDateString("id-ID")}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Sport Activity Info */}
          {transaction.sport_activity && (
            <div>
              <h3 className="font-semibold text-lg mb-3">Sport Activity</h3>
              <div className="space-y-3">
                <div>
                  <span className="font-medium">Name:</span>
                  <p className="text-gray-700">{transaction.sport_activity.name}</p>
                </div>
                <div>
                  <span className="font-medium">Description:</span>
                  <p className="text-gray-700">{transaction.sport_activity.description}</p>
                </div>
                <div className="flex items-center text-sm">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="font-medium mr-2">Location:</span>
                  <span>{transaction.sport_activity.location}</span>
                </div>
              </div>
            </div>
          )}

          <Separator />

          {/* Payment Info */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Payment Details</h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between">
                <span>Quantity:</span>
                <span>{transaction.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span>Unit Price:</span>
                <span>
                  Rp{" "}
                  {transaction.sport_activity
                    ? transaction.sport_activity.price.toLocaleString("id-ID")
                    : (transaction.total_price / transaction.quantity).toLocaleString("id-ID")}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total Price:</span>
                <span className="flex items-center">
                  <DollarSign className="w-4 h-4 mr-1" />
                  Rp {transaction.total_price.toLocaleString("id-ID")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
