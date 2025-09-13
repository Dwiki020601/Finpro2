"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { sportActivitiesApi, locationApi, sportCategoriesApi } from "@/lib/api"
import type { SportActivity, Province, City, SportCategory, ApiResponse } from "@/types/api"
import { MapPin, DollarSign, Search, Calendar, Clock, Users } from "lucide-react"
import Image from "next/image"
import { SportActivityDetailModal } from "@/components/sport-activity-detail-modal"

export function SportActivities() {
  const [activities, setActivities] = useState<SportActivity[]>([])
  const [provinces, setProvinces] = useState<Province[]>([])
  const [cities, setCities] = useState<City[]>([])
  const [categories, setCategories] = useState<SportCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProvince, setSelectedProvince] = useState<string>("")
  const [selectedCity, setSelectedCity] = useState<string>("")
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const [selectedActivity, setSelectedActivity] = useState<SportActivity | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [activitiesRes, provincesRes, categoriesRes] = await Promise.all([
          sportActivitiesApi.getAll({ is_paginate: false, per_page: 12 }),
          locationApi.getProvinces({ is_paginate: false }),
          sportCategoriesApi.getAll({ is_paginate: false }),
        ])

        setActivities(Array.isArray(activitiesRes) ? activitiesRes : [])
        setProvinces(Array.isArray(provincesRes) ? provincesRes : [
          { id: 1, name: "DKI Jakarta", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
          { id: 2, name: "Jawa Barat", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
          { id: 3, name: "Jawa Tengah", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" }
        ])
        setCategories(Array.isArray(categoriesRes) ? categoriesRes : [
          { id: 1, name: "Football", description: "Football activities", image_url: "/placeholder.jpg", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
          { id: 2, name: "Basketball", description: "Basketball activities", image_url: "/placeholder.jpg", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
          { id: 3, name: "Tennis", description: "Tennis activities", image_url: "/placeholder.jpg", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" }
        ])
      } catch (error) {
        console.error("Error loading initial data:", error)
        // Fallback data for testing when API is not available
        setProvinces([
          { id: 1, name: "DKI Jakarta", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
          { id: 2, name: "Jawa Barat", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
          { id: 3, name: "Jawa Tengah", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" }
        ])
        setCategories([
          { id: 1, name: "Football", description: "Football activities", image_url: "/placeholder.jpg", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
          { id: 2, name: "Basketball", description: "Basketball activities", image_url: "/placeholder.jpg", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
          { id: 3, name: "Tennis", description: "Tennis activities", image_url: "/placeholder.jpg", created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" }
        ])
        setActivities([
          {
            id: 1,
            title: "Sepak bola asik, join yuk",
            description: "*MF TANGSEL x MF DEPOK x MF BOGOR*",
            price: 70000,
            price_discount: null,
            slot: 2,
            address: "Lapangan Revo, Jakarta Timur",
            map_url: "https://maps.app.goo.gl/h1AV4bfB2cojJMxK7",
            activity_date: "2025-02-01",
            start_time: "06:00:00",
            end_time: "07:00:00",
            city_id: 3172,
            sport_category_id: 2,
            user_id: 56,
            created_at: "2024-08-13T04:41:11.000000Z",
            updated_at: "2025-01-30T15:49:17.000000Z",
            organizer: {
              id: 56,
              name: "claudio",
              email: "adminclaudio@gmail.com"
            },
            city: {
              city_id: 3172,
              province_id: 31,
              city_name: "Jakarta Timur",
              city_name_full: "Kota Jakarta Timur",
              city_type: "kota",
              city_lat: null,
              city_lon: null,
              province: {
                province_id: 31,
                province_name: "DKI Jakarta",
                province_name_abbr: "DKI",
                province_name_id: "DKI Jakarta",
                province_name_en: "Special Capital Region of Jakarta",
                province_capital_city_id: 3173,
                iso_code: "ID-JK",
                iso_name: "Jakarta Raya",
                iso_type: "special district",
                iso_geounit: "JW",
                timezone: 7,
                province_lat: -6.21154,
                province_lon: 106.845169
              }
            }
          }
        ])
      } finally {
        setLoading(false)
      }
    }

    loadInitialData()
  }, [])

  // Load cities when province changes
  useEffect(() => {
    if (selectedProvince) {
      const loadCities = async () => {
        try {
          const citiesRes = await locationApi.getCitiesByProvince(Number.parseInt(selectedProvince), {
            is_paginate: false,
          })
          setCities(Array.isArray(citiesRes) ? citiesRes : [
            { id: 3171, name: "Jakarta Selatan", province_id: 1, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
            { id: 3172, name: "Jakarta Timur", province_id: 1, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
            { id: 3173, name: "Jakarta Pusat", province_id: 1, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" }
          ])
        } catch (error) {
          console.error("Error loading cities:", error)
          setCities([
            { id: 3171, name: "Jakarta Selatan", province_id: 1, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
            { id: 3172, name: "Jakarta Timur", province_id: 1, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
            { id: 3173, name: "Jakarta Pusat", province_id: 1, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" }
          ])
        }
      }
      loadCities()
    } else {
      setCities([])
      setSelectedCity("")
    }
  }, [selectedProvince])

  // Filter activities based on search and filters
  const handleSearch = async () => {
    setLoading(true)
    try {
      const params: any = {
        is_paginate: false,
        per_page: 12,
      }

      if (searchTerm) params.search = searchTerm
      if (selectedCategory) params.sport_category_id = Number.parseInt(selectedCategory)
      if (selectedCity) params.city_id = Number.parseInt(selectedCity)

      const activitiesRes = await sportActivitiesApi.getAll(params)
      setActivities((activitiesRes as ApiResponse<SportActivity[]>).data || [])
    } catch (error) {
      console.error("Error searching activities:", error)
    } finally {
      setLoading(false)
    }
  }

  const resetFilters = () => {
    setSearchTerm("")
    setSelectedProvince("")
    setSelectedCity("")
    setSelectedCategory("")
    // Reload all activities
    const loadAll = async () => {
      setLoading(true)
      try {
        const activitiesRes = await sportActivitiesApi.getAll({ is_paginate: false, per_page: 12 })
        setActivities(Array.isArray(activitiesRes) ? activitiesRes : [])
      } catch (error) {
        console.error("Error loading activities:", error)
      } finally {
        setLoading(false)
      }
    }
    loadAll()
  }

  const handleViewDetails = async (activityId: number) => {
    try {
      const response = await sportActivitiesApi.getById(activityId)
      setSelectedActivity(response as SportActivity)
      setIsModalOpen(true)
    } catch (error) {
      console.error("Error loading activity details:", error)
      // Find the activity from the current list as fallback
      const activity = activities.find(a => a.id === activityId)
      if (activity) {
        setSelectedActivity(activity)
        setIsModalOpen(true)
      }
    }
  }

  if (loading && activities.length === 0) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading sports activities...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="activities" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Available Sports Activities</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find and book your favorite sports activities across Indonesia
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search activities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={selectedProvince} onValueChange={setSelectedProvince}>
              <SelectTrigger>
                <SelectValue placeholder="Select Province" />
              </SelectTrigger>
              <SelectContent>
                {provinces.filter(province => province.id && province.name).map((province) => (
                  <SelectItem key={province.id} value={String(province.id)}>
                    {province.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCity} onValueChange={setSelectedCity} disabled={!selectedProvince}>
              <SelectTrigger>
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent>
                {cities.filter(city => city.id && city.name).map((city) => (
                  <SelectItem key={city.id} value={String(city.id)}>
                    {city.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.filter(category => category.id && category.name).map((category) => (
                  <SelectItem key={category.id} value={String(category.id)}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 mt-4">
            <Button onClick={handleSearch} disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </Button>
            <Button variant="outline" onClick={resetFilters}>
              Reset Filters
            </Button>
          </div>
        </div>

        {/* Activities Grid */}
        {activities.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No activities found. Try adjusting your search criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((activity) => (
              <Card key={activity.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src="/placeholder.svg?height=200&width=400&query=sports activity"
                    alt={activity.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-semibold text-balance">{activity.title}</CardTitle>
                    <Badge variant="secondary" className="ml-2">
                      <DollarSign className="w-3 h-3 mr-1" />
                      {activity.price ? activity.price.toLocaleString("id-ID") : '0'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{activity.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="truncate">{activity.address}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{activity.activity_date ? new Date(activity.activity_date).toLocaleDateString("id-ID") : 'N/A'}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>{activity.start_time} - {activity.end_time}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="w-4 h-4 mr-2" />
                      <span>{activity.slot || 0} slot tersedia</span>
                    </div>
                  </div>
                  
                  {activity.organizer && (
                    <div className="text-xs text-gray-400 mb-3">
                      Organizer: {activity.organizer.name}
                    </div>
                  )}
                  
                  <Button className="w-full" onClick={() => handleViewDetails(activity.id)}>View Details</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Sport Activity Detail Modal */}
        <SportActivityDetailModal
          activity={selectedActivity}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setSelectedActivity(null)
          }}
        />
      </div>
    </section>
  )
}
