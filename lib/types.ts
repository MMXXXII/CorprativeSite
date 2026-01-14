export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  provider?: "email" | "vk" | "google"
}

export interface Salon {
  id: string
  title: string
  description: string
  date: string
  location: string
  image?: string
  registrations: Registration[]
}

export interface Excursion {
  id: string
  title: string
  description: string
  date: string
  location: string
  duration: string
  image?: string
  registrations: Registration[]
}

export interface Exhibition {
  id: string
  title: string
  description: string
  startDate: string
  endDate: string
  location: string
  image?: string
  registrations: Registration[]
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  image?: string
  registrations: Registration[]
}

export interface Registration {
  id: string
  date: string
  personCount: number
  contactName: string
  contactPhone?: string
  contactEmail?: string
  notes?: string
  visitors?: string[]
}

export type EventType = "salon" | "excursion" | "exhibition" | "event"