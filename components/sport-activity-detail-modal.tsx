
"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { SportActivity } from "@/types/api"
import { MapPin, DollarSign, Calendar, Clock, Users, User, ExternalLink } from "lucide-react"
import Image from "next/image"

interface SportActivityDetailModalProps {
  activity: SportActivity | null
  isOpen: boolean
  onClose: () => void
}

export function SportActivityDetailModal({ activity, isOpen, onClose }: SportActivityDetailModalProps) {
  if (!activity) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex justify-between items-start">
            <DialogTitle className="text-2xl">{activity.title}</DialogTitle>
            <Badge variant="secondary" className="ml-2">
              <DollarSign className="w-3 h-3 mr-1" />
              Rp {activity.price ? activity.price.toLocaleString("id-ID") : '0'}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Activity Image */}
          <div className="relative h-64 w-full rounded-lg overflow-hidden">
            <Image
              src="/placeholder.svg?height=300&width=600&query=sports activity"
              alt={activity.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Activity Description */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Description</h3>
            <p className="text-gray-700">{activity.description}</p>
          </div>

          <Separator />

          {/* Activity Details */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Activity Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center text-sm">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="font-medium w-20">Date:</span>
                <span>{activity.activity_date ? new Date(activity.activity_date).toLocaleDateString("id-ID") : 'N/A'}</span>
              </div>
              <div className="flex items-center text-sm">
                <Clock className="w-4 h-4 mr-2" />
                <span className="font-medium w-20">Time:</span>
                <span>{activity.start_time} - {activity.end_time}</span>
              </div>
              <div className="flex items-center text-sm">
                <Users className="w-4 h-4 mr-2" />
                <span className="font-medium w-20">Slots:</span>
                <span>{activity.slot || 0} available</span>
              </div>
              <div className="flex items-center text-sm">
                <DollarSign className="w-4 h-4 mr-2" />
                <span className="font-medium w-20">Price:</span>
                <span>Rp {activity.price ? activity.price.toLocaleString("id-ID") : '0'}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Location */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Location</h3>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="font-medium">Address:</span>
                <span className="ml-2">{activity.address}</span>
              </div>
              {activity.city && (
                <div className="text-sm text-gray-600">
                  {activity.city.city_name_full}, {activity.city.province.province_name}
                </div>
              )}
              {activity.map_url && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => window.open(activity.map_url, '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View on Map
                </Button>
              )}
            </div>
          </div>

          <Separator />

          {/* Organizer */}
          {activity.organizer && (
            <div>
              <h3 className="font-semibold text-lg mb-3">Organizer</h3>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-500" />
                </div>
                <div>
                  <div className="font-medium">{activity.organizer.name}</div>
                  <div className="text-sm text-gray-500">{activity.organizer.email}</div>
                </div>
              </div>
            </div>
          )}

          {/* Participants */}
          {activity.participants && activity.participants.length > 0 && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold text-lg mb-3">Participants ({activity.participants.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                  {activity.participants.map((participant) => (
                    <div key={participant.id} className="flex items-center space-x-2 p-2 bg-gray-50 rounded">
                      <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                        <User className="w-3 h-3 text-gray-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">{participant.user.name}</div>
                        <div className="text-xs text-gray-500">{participant.user.email}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button className="flex-1" size="lg">
              Join Activity
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
