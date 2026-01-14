"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  getEventById,
  addEventRegistration,
  updateEventRegistration,
  deleteEventRegistration,
  exportToCSV,
  downloadFile,
} from "@/lib/storage"
import type { Event as EventType, Registration } from "@/lib/types"
import { RegistrationTable } from "@/components/registration-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, MapPin, Clock, Download, Upload } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [event, setEvent] = useState<EventType | null>(null)

  useEffect(() => {
    const data = getEventById(id)
    if (data) {
      setEvent(data)
    }
  }, [id])

  const handleAddRegistration = (registration: Omit<Registration, "id">) => {
    const newRegistration: Registration = {
      ...registration,
      id: Date.now().toString(),
    }
    addEventRegistration(id, newRegistration)
    setEvent(getEventById(id) || null)
  }

  const handleUpdateRegistration = (registration: Registration) => {
    updateEventRegistration(id, registration)
    setEvent(getEventById(id) || null)
  }

  const handleDeleteRegistration = (registrationId: string) => {
    deleteEventRegistration(id, registrationId)
    setEvent(getEventById(id) || null)
  }

  const handleExportCSV = () => {
    if (event) {
      const csv = exportToCSV(event.registrations, event.title)
      downloadFile(csv, `${event.title.replace(/\s+/g, "_")}_записи.csv`, "csv")
    }
  }

  const handleExportJSON = () => {
    if (event) {
      const json = JSON.stringify(event.registrations, null, 2)
      downloadFile(json, `${event.title.replace(/\s+/g, "_")}_записи.json`, "json")
    }
  }

  const handleImport = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".json"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (eventLoad) => {
          try {
            const data = JSON.parse(eventLoad.target?.result as string) as Registration[]
            data.forEach((reg) => {
              const newReg: Registration = {
                ...reg,
                id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
              }
              addEventRegistration(id, newReg)
            })
            setEvent(getEventById(id) || null)
          } catch {
            alert("Ошибка при импорте файла")
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  if (!event) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Загрузка...</p>
      </div>
    )
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => router.back()} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Назад к мероприятиям
      </Button>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="rounded-xl overflow-hidden border border-border bg-card">
            <div className="relative aspect-[4/3]">
              <Image
                src={event.image || "/placeholder.svg?height=300&width=400&query=theater performance"}
                alt={event.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <h1 className="text-2xl font-bold text-foreground">{event.title}</h1>
              <p className="text-muted-foreground">{event.description}</p>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(event.date)}
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <Clock className="h-3 w-3" />
                  {event.time}
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <MapPin className="h-3 w-3" />
                  {event.location}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-end gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  Экспорт
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={handleExportCSV}>Экспорт в CSV</DropdownMenuItem>
                <DropdownMenuItem onClick={handleExportJSON}>Экспорт в JSON</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="outline" className="gap-2 bg-transparent" onClick={handleImport}>
              <Upload className="h-4 w-4" />
              Импорт
            </Button>
          </div>

          <RegistrationTable
            registrations={event.registrations}
            onAdd={handleAddRegistration}
            onUpdate={handleUpdateRegistration}
            onDelete={handleDeleteRegistration}
          />
        </div>
      </div>
    </div>
  )
}
