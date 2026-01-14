"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, Clock } from "lucide-react"

interface EventCardProps {
  id: string
  title: string
  description: string
  date: string
  endDate?: string
  location: string
  image?: string
  registrationCount: number
  totalPersons: number
  href: string
  duration?: string
  time?: string
}

export function EventCard({
  title,
  description,
  date,
  endDate,
  location,
  image,
  registrationCount,
  totalPersons,
  href,
  duration,
  time,
}: EventCardProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <Link href={href}>
      <Card className="group overflow-hidden transition-all hover:shadow-lg hover:border-primary/30">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={image || "/placeholder.svg?height=200&width=400&query=theater event"}
            alt={title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <h3 className="text-lg font-semibold text-white line-clamp-1">{title}</h3>
          </div>
        </div>

        <CardContent className="p-4 space-y-3">
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="gap-1">
              <Calendar className="h-3 w-3" />
              {formatDate(date)}
              {endDate && ` - ${formatDate(endDate)}`}
            </Badge>

            {time && (
              <Badge variant="secondary" className="gap-1">
                <Clock className="h-3 w-3" />
                {time}
              </Badge>
            )}

            {duration && (
              <Badge variant="secondary" className="gap-1">
                <Clock className="h-3 w-3" />
                {duration}
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="truncate max-w-[150px]">{location}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">
                {registrationCount} записей ({totalPersons} чел.)
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
