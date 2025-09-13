// Type definitions for API responses
export interface SportActivity {
  id: number
  title: string
  description: string
  price: number
  price_discount?: number | null
  slot: number
  address: string
  map_url: string
  activity_date: string
  start_time: string
  end_time: string
  city_id: number
  sport_category_id: number
  user_id: number
  created_at: string
  updated_at: string
  organizer?: {
    id: number
    name: string
    email: string
  }
  city?: {
    city_id: number
    province_id: number
    city_name: string
    city_name_full: string
    city_type: string
    city_lat: number | null
    city_lon: number | null
    province: {
      province_id: number
      province_name: string
      province_name_abbr: string
      province_name_id: string
      province_name_en: string
      province_capital_city_id: number
      iso_code: string
      iso_name: string
      iso_type: string
      iso_geounit: string
      timezone: number
      province_lat: number
      province_lon: number
    }
  }
  sport_category?: any
  participants?: Array<{
    id: number
    sport_activity_id: number
    user_id: number
    user: {
      id: number
      name: string
      email: string
    }
  }>
}

export interface Province {
  id: number
  name: string
  created_at: string
  updated_at: string
}

export interface City {
  id: number
  name: string
  province_id: number
  created_at: string
  updated_at: string
}

export interface SportCategory {
  id: number
  name: string
  description: string
  image_url: string
  created_at: string
  updated_at: string
}

export interface Transaction {
  id: number
  user_id: number
  sport_activity_id: number
  quantity: number
  total_price: number
  status: string
  booking_date: string
  created_at: string
  updated_at: string
  sport_activity?: SportActivity
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  meta?: {
    current_page: number
    per_page: number
    total: number
    last_page: number
  }
}
