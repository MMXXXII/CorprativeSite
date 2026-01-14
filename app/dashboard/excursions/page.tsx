"use client"

import { useState, useEffect } from "react"
import { getExcursions } from "@/lib/storage"
import type { Excursion } from "@/lib/types"
import { EventCard } from "@/components/event-card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function ExcursionsPage() {
  const [excursions, setExcursions] = useState<Excursion[]>([])

  useEffect(() => {
    setExcursions(getExcursions())
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Экскурсии</h2>
          <p className="text-muted-foreground">Управление записями на экскурсии</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Добавить экскурсию
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {excursions.map((excursion) => (
          <EventCard
            key={excursion.id}
            id={excursion.id}
            title={excursion.title}
            description={excursion.description}
            date={excursion.date}
            location={excursion.location}
            image={excursion.image}
            duration={excursion.duration}
            registrationCount={excursion.registrations.length}
            totalPersons={excursion.registrations.reduce((sum, r) => sum + r.personCount, 0)}
            href={`/dashboard/excursions/${excursion.id}`}
          />
        ))}
      </div>

      {excursions.length === 0 && (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <h3 className="text-lg font-medium">Нет экскурсий</h3>
          <p className="mt-2 text-sm text-muted-foreground">Создайте первую экскурсию</p>
        </div>
      )}
    </div>
  )
}
