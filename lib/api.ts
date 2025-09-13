// API configuration and utility functions for sports reservation
const API_BASE_URL = "https://sport-reservation-api-bootcamp.do.dibimbing.id/api/v1"

// Get headers with token from localStorage
const getHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null
  return {
    ...(token && { Authorization: `Bearer ${token}` }),
    "Content-Type": "application/json",
    Accept: "application/json",
  }
}

// Generic API fetch function
async function apiRequest<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: getHeaders(),
  })

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`)
  }

  const data = await response.json()
  
  // Handle the actual API response structure
  if (data && typeof data === 'object' && data.error === false && data.result !== undefined) {
    return data.result as T
  }
  
  // If it's an array or object, return as is
  if (Array.isArray(data) || (data && typeof data === 'object')) {
    return data as T
  }
  
  // Fallback for unexpected response structure
  return data as T
}

// Sport Activities API
export const sportActivitiesApi = {
  getAll: (params?: {
    is_paginate?: boolean
    per_page?: number
    page?: number
    search?: string | null
    sport_category_id?: number
    city_id?: number
  }) => {
    const searchParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          searchParams.append(key, String(value))
        }
      })
    }
    return apiRequest(`/sport-activities?${searchParams.toString()}`)
  },

  getById: (id: number) => apiRequest(`/sport-activities/${id}`),
}

// Location API
export const locationApi = {
  getProvinces: (params?: {
    is_paginate?: boolean
    per_page?: number
    page?: number
  }) => {
    const searchParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, value.toString())
        }
      })
    }
    return apiRequest(`/location/provinces?${searchParams.toString()}`)
  },

  getCities: (params?: {
    is_paginate?: boolean
    per_page?: number
    page?: number
  }) => {
    const searchParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, value.toString())
        }
      })
    }
    return apiRequest(`/location/cities?${searchParams.toString()}`)
  },

  getCitiesByProvince: (
    provinceId: number,
    params?: {
      is_paginate?: boolean
      per_page?: number
      page?: number
    },
  ) => {
    const searchParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, value.toString())
        }
      })
    }
    return apiRequest(`/location/cities/${provinceId}?${searchParams.toString()}`)
  },
}

// Sport Categories API
export const sportCategoriesApi = {
  getAll: (params?: {
    is_paginate?: boolean
    per_page?: number
    page?: number
  }) => {
    const searchParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, value.toString())
        }
      })
    }
    return apiRequest(`/sport-categories?${searchParams.toString()}`)
  },
}

// Transaction API
export const transactionApi = {
  getMyTransactions: (params?: {
    is_paginate?: boolean
    per_page?: number
    page?: number
    search?: string | null
  }) => {
    const searchParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          searchParams.append(key, String(value))
        }
      })
    }
    return apiRequest(`/my-transaction?${searchParams.toString()}`)
  },

  getAllTransactions: (params?: {
    is_paginate?: boolean
    per_page?: number
    page?: number
    search?: string | null
  }) => {
    const searchParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          searchParams.append(key, String(value))
        }
      })
    }
    return apiRequest(`/all-transaction?${searchParams.toString()}`)
  },

  getById: (id: number) => apiRequest(`/transaction/${id}`),
}
