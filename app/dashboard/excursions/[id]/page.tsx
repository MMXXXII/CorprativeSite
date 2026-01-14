"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  getExcursionById,
  addExcursionRegistration,
  updateExcursionRegistration,
  deleteExcursionRegistration,
  exportToCSV,
  downloadFile,
} from "@/lib/storage"
import type { Excursion, Registration } from "@/lib/types"
import { RegistrationTable } from "@/components/registration-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, MapPin, Clock, Download, Upload } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function ExcursionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [excursion, setExcursion] = useState<Excursion | null>(null)

  useEffect(() => {
    const data = getExcursionById(id)
    if (data) {
      setExcursion(data)
    }
  }, [id])

  const handleAddRegistration = (registration: Omit<Registration, "id">) => {
    const newRegistration: Registration = {
      ...registration,
      id: Date.now().toString(),
    }
    addExcursionRegistration(id, newRegistration)
    setExcursion(getExcursionById(id) || null)
  }

  const handleUpdateRegistration = (registration: Registration) => {
    updateExcursionRegistration(id, registration)
    setExcursion(getExcursionById(id) || null)
  }

  const handleDeleteRegistration = (registrationId: string) => {
    deleteExcursionRegistration(id, registrationId)
    setExcursion(getExcursionById(id) || null)
  }

  const handleExportCSV = () => {
    if (excursion) {
      const csv = exportToCSV(excursion.registrations, excursion.title)
      downloadFile(csv, `${excursion.title.replace(/\s+/g, "_")}_записи.csv`, "csv")
    }
  }

  const handleExportJSON = () => {
    if (excursion) {
      const json = JSON.stringify(excursion.registrations, null, 2)
      downloadFile(json, `${excursion.title.replace(/\s+/g, "_")}_записи.json`, "json")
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
        reader.onload = (event) => {
          try {
            const data = JSON.parse(event.target?.result as string) as Registration[]
            data.forEach((reg) => {
              const newReg: Registration = {
                ...reg,
                id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
              }
              addExcursionRegistration(id, newReg)
            })
            setExcursion(getExcursionById(id) || null)
          } catch {
            alert("Ошибка при импорте файла")
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  if (!excursion) {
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
        Назад к экскурсиям
      </Button>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="rounded-xl overflow-hidden border border-border bg-card">
            <div className="relative aspect-[4/3]">
              <Image
                src={excursion.image || "/placeholder.svg?height=300&width=400&query=theater tour"}
                alt={excursion.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <h1 className="text-2xl font-bold text-foreground">{excursion.title}</h1>
              <p className="text-muted-foreground">{excursion.description}</p>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(excursion.date)}
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <Clock className="h-3 w-3" />
                  {excursion.duration}
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <MapPin className="h-3 w-3" />
                  {excursion.location}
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
            registrations={excursion.registrations}
            onAdd={handleAddRegistration}
            onUpdate={handleUpdateRegistration}
            onDelete={handleDeleteRegistration}
          />
        </div>
      </div>
    </div>
  )
}
