"use client"

import { useState, useEffect } from "react"
import { getEvents } from "@/lib/storage"
import type { Event as EventType } from "@/lib/types"
import { EventCard } from "@/components/event-card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function EventsPage() {
  const [events, setEvents] = useState<EventType[]>([])

  useEffect(() => {
    setEvents(getEvents())
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Мероприятия</h2>
          <p className="text-muted-foreground">Управление записями на мероприятия и спектакли</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Добавить мероприятие
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard
            key={event.id}
            id={event.id}
            title={event.title}
            description={event.description}
            date={event.date}
            time={event.time}
            location={event.location}
            image={event.image}
            registrationCount={event.registrations.length}
            totalPersons={event.registrations.reduce((sum, r) => sum + r.personCount, 0)}
            href={`/dashboard/events/${event.id}`}
          />
        ))}
      </div>

      {events.length === 0 && (
        <div className="rounded-lg border border-dashed border-border p-12 text-center">
          <h3 className="text-lg font-medium">Нет мероприятий</h3>
          <p className="mt-2 text-sm text-muted-foreground">Создайте первое мероприятие</p>
        </div>
      )}
    </div>
  )
}
