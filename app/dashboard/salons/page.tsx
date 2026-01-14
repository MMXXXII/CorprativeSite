"use client"

import { useState, useEffect } from "react"
import { getSalons } from "@/lib/storage"
import type { Salon } from "@/lib/types"
import { EventCard } from "@/components/event-card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function SalonsPage() {
  const [salons, setSalons] = useState<Salon[]>([])

  useEffect(() => {
    setSalons(getSalons())
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Музыкальные салоны</h2>
          <p className="text-muted-foreground">Управление записями на музыкальные салоны</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Добавить салон
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {salons.map((salon) => (
          <EventCard
            key={salon.id}
            id={salon.id}
            title={salon.title}
            description={salon.description}
            date={salon.date}
            location={salon.location}
            image={salon.image}
            registrationCount={salon.registrations.length}
            totalPersons={salon.registrations.reduce((sum, r) => sum + r.personCount, 0)}
            href={`/dashboard/salons/${salon.id}`}
          />
        ))}
      </div>

      {salons.length === 0 && (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <h3 className="text-lg font-medium">Нет салонов</h3>
          <p className="mt-2 text-sm text-muted-foreground">Создайте первый музыкальный салон</p>
        </div>
      )}
    </div>
  )
}
