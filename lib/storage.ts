import type { Salon, Excursion, Exhibition, Event as EventType, Registration } from "./types"
import { mockSalons, mockExcursions, mockExhibitions, mockEvents } from "./mock-data"

const STORAGE_KEYS = {
  salons: "imt_salons",
  excursions: "imt_excursions",
  exhibitions: "imt_exhibitions",
  events: "imt_events",
  user: "imt_user",
}

// Initialize with mock data if empty
function initializeStorage() {
  if (typeof window === "undefined") return

  if (!localStorage.getItem(STORAGE_KEYS.salons)) {
    localStorage.setItem(STORAGE_KEYS.salons, JSON.stringify(mockSalons))
  }
  if (!localStorage.getItem(STORAGE_KEYS.excursions)) {
    localStorage.setItem(STORAGE_KEYS.excursions, JSON.stringify(mockExcursions))
  }
  if (!localStorage.getItem(STORAGE_KEYS.exhibitions)) {
    localStorage.setItem(STORAGE_KEYS.exhibitions, JSON.stringify(mockExhibitions))
  }
  if (!localStorage.getItem(STORAGE_KEYS.events)) {
    localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(mockEvents))
  }
}

// Salons
export function getSalons(): Salon[] {
  if (typeof window === "undefined") return mockSalons
  initializeStorage()
  const data = localStorage.getItem(STORAGE_KEYS.salons)
  return data ? JSON.parse(data) : mockSalons
}

export function getSalonById(id: string): Salon | undefined {
  return getSalons().find((s) => s.id === id)
}

export function saveSalons(salons: Salon[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.salons, JSON.stringify(salons))
}

export function addSalonRegistration(salonId: string, registration: Registration) {
  const salons = getSalons()
  const salon = salons.find((s) => s.id === salonId)
  if (salon) {
    salon.registrations.push(registration)
    saveSalons(salons)
  }
}

export function updateSalonRegistration(salonId: string, registration: Registration) {
  const salons = getSalons()
  const salon = salons.find((s) => s.id === salonId)
  if (salon) {
    const index = salon.registrations.findIndex((r) => r.id === registration.id)
    if (index !== -1) {
      salon.registrations[index] = registration
      saveSalons(salons)
    }
  }
}

export function deleteSalonRegistration(salonId: string, registrationId: string) {
  const salons = getSalons()
  const salon = salons.find((s) => s.id === salonId)
  if (salon) {
    salon.registrations = salon.registrations.filter((r) => r.id !== registrationId)
    saveSalons(salons)
  }
}

// Excursions
export function getExcursions(): Excursion[] {
  if (typeof window === "undefined") return mockExcursions
  initializeStorage()
  const data = localStorage.getItem(STORAGE_KEYS.excursions)
  return data ? JSON.parse(data) : mockExcursions
}

export function getExcursionById(id: string): Excursion | undefined {
  return getExcursions().find((e) => e.id === id)
}

export function saveExcursions(excursions: Excursion[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.excursions, JSON.stringify(excursions))
}

export function addExcursionRegistration(excursionId: string, registration: Registration) {
  const excursions = getExcursions()
  const excursion = excursions.find((e) => e.id === excursionId)
  if (excursion) {
    excursion.registrations.push(registration)
    saveExcursions(excursions)
  }
}

export function updateExcursionRegistration(excursionId: string, registration: Registration) {
  const excursions = getExcursions()
  const excursion = excursions.find((e) => e.id === excursionId)
  if (excursion) {
    const index = excursion.registrations.findIndex((r) => r.id === registration.id)
    if (index !== -1) {
      excursion.registrations[index] = registration
      saveExcursions(excursions)
    }
  }
}

export function deleteExcursionRegistration(excursionId: string, registrationId: string) {
  const excursions = getExcursions()
  const excursion = excursions.find((e) => e.id === excursionId)
  if (excursion) {
    excursion.registrations = excursion.registrations.filter((r) => r.id !== registrationId)
    saveExcursions(excursions)
  }
}

// Exhibitions
export function getExhibitions(): Exhibition[] {
  if (typeof window === "undefined") return mockExhibitions
  initializeStorage()
  const data = localStorage.getItem(STORAGE_KEYS.exhibitions)
  return data ? JSON.parse(data) : mockExhibitions
}

export function getExhibitionById(id: string): Exhibition | undefined {
  return getExhibitions().find((e) => e.id === id)
}

export function saveExhibitions(exhibitions: Exhibition[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.exhibitions, JSON.stringify(exhibitions))
}

export function addExhibitionRegistration(exhibitionId: string, registration: Registration) {
  const exhibitions = getExhibitions()
  const exhibition = exhibitions.find((e) => e.id === exhibitionId)
  if (exhibition) {
    exhibition.registrations.push(registration)
    saveExhibitions(exhibitions)
  }
}

export function updateExhibitionRegistration(exhibitionId: string, registration: Registration) {
  const exhibitions = getExhibitions()
  const exhibition = exhibitions.find((e) => e.id === exhibitionId)
  if (exhibition) {
    const index = exhibition.registrations.findIndex((r) => r.id === registration.id)
    if (index !== -1) {
      exhibition.registrations[index] = registration
      saveExhibitions(exhibitions)
    }
  }
}

export function deleteExhibitionRegistration(exhibitionId: string, registrationId: string) {
  const exhibitions = getExhibitions()
  const exhibition = exhibitions.find((e) => e.id === exhibitionId)
  if (exhibition) {
    exhibition.registrations = exhibition.registrations.filter((r) => r.id !== registrationId)
    saveExhibitions(exhibitions)
  }
}

// Events
export function getEvents(): EventType[] {
  if (typeof window === "undefined") return mockEvents
  initializeStorage()
  const data = localStorage.getItem(STORAGE_KEYS.events)
  return data ? JSON.parse(data) : mockEvents
}

export function getEventById(id: string): EventType | undefined {
  return getEvents().find((e) => e.id === id)
}

export function saveEvents(events: EventType[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events))
}

export function addEventRegistration(eventId: string, registration: Registration) {
  const events = getEvents()
  const event = events.find((e) => e.id === eventId)
  if (event) {
    event.registrations.push(registration)
    saveEvents(events)
  }
}

export function updateEventRegistration(eventId: string, registration: Registration) {
  const events = getEvents()
  const event = events.find((e) => e.id === eventId)
  if (event) {
    const index = event.registrations.findIndex((r) => r.id === registration.id)
    if (index !== -1) {
      event.registrations[index] = registration
      saveEvents(events)
    }
  }
}

export function deleteEventRegistration(eventId: string, registrationId: string) {
  const events = getEvents()
  const event = events.find((e) => e.id === eventId)
  if (event) {
    event.registrations = event.registrations.filter((r) => r.id !== registrationId)
    saveEvents(events)
  }
}

// Export/Import functions
export function exportToJSON(type: "salons" | "excursions" | "exhibitions" | "events") {
  let data: unknown
  switch (type) {
    case "salons":
      data = getSalons()
      break
    case "excursions":
      data = getExcursions()
      break
    case "exhibitions":
      data = getExhibitions()
      break
    case "events":
      data = getEvents()
      break
  }
  return JSON.stringify(data, null, 2)
}

export function exportToCSV(registrations: Registration[], itemTitle: string) {
  const headers = ["Дата записи", "Количество человек", "Контактное лицо", "Телефон", "Email", "Примечания"]
  const rows = registrations.map((r) => [
    r.date,
    r.personCount.toString(),
    r.contactName,
    r.contactPhone || "",
    r.contactEmail || "",
    r.notes || "",
  ])

  const csvContent = [headers.join(";"), ...rows.map((row) => row.join(";"))].join("\n")

  return `${itemTitle}\n\n${csvContent}`
}

export function downloadFile(content: string, filename: string, type: "json" | "csv") {
  const mimeType = type === "json" ? "application/json" : "text/csv;charset=utf-8"
  const blob = new Blob(["\ufeff" + content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function importFromJSON(jsonString: string, type: "salons" | "excursions" | "exhibitions" | "events") {
  try {
    const data = JSON.parse(jsonString)
    switch (type) {
      case "salons":
        saveSalons(data)
        break
      case "excursions":
        saveExcursions(data)
        break
      case "exhibitions":
        saveExhibitions(data)
        break
      case "events":
        saveEvents(data)
        break
    }
    return true
  } catch {
    return false
  }
}
