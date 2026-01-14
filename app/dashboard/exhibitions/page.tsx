"use client"

import { useState, useEffect } from "react"
import { getExhibitions } from "@/lib/storage"
import type { Exhibition } from "@/lib/types"
import { EventCard } from "@/components/event-card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function ExhibitionsPage() {
  const [exhibitions, setExhibitions] = useState<Exhibition[]>([])

  useEffect(() => {
    setExhibitions(getExhibitions())
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Выставки</h2>
          <p className="text-muted-foreground">Управление записями на выставки</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Добавить выставку
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {exhibitions.map((exhibition) => (
          <EventCard
            key={exhibition.id}
            id={exhibition.id}
            title={exhibition.title}
            description={exhibition.description}
            date={exhibition.startDate}
            endDate={exhibition.endDate}
            location={exhibition.location}
            image={exhibition.image}
            registrationCount={exhibition.registrations.length}
            totalPersons={exhibition.registrations.reduce((sum, r) => sum + r.personCount, 0)}
            href={`/dashboard/exhibitions/${exhibition.id}`}
          />
        ))}
      </div>

      {exhibitions.length === 0 && (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <h3 className="text-lg font-medium">Нет выставок</h3>
          <p className="mt-2 text-sm text-muted-foreground">Создайте первую выставку</p>
        </div>
      )}
    </div>
  )
}
