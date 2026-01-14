"use client"

import type React from "react"
import { useState, useRef } from "react"
import type { Registration } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Plus, Pencil, Trash2, Users, X, Eye, Download, Upload } from "lucide-react"

interface RegistrationTableProps {
  registrations: Registration[]
  onAdd: (registration: Omit<Registration, "id">) => void
  onUpdate: (registration: Registration) => void
  onDelete: (id: string) => void
}

export function RegistrationTable({ registrations, onAdd, onUpdate, onDelete }: RegistrationTableProps) {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [editingRegistration, setEditingRegistration] = useState<Registration | null>(null)
  const [viewingVisitors, setViewingVisitors] = useState<string[] | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const editFileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    personCount: 1,
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    notes: "",
    visitors: [""] as string[],
  })

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split("T")[0],
      personCount: 1,
      contactName: "",
      contactPhone: "",
      contactEmail: "",
      notes: "",
      visitors: [""],
    })
  }

  const updateVisitorCount = (count: number) => {
    const currentVisitors = [...formData.visitors]
    if (count > currentVisitors.length) {
      while (currentVisitors.length < count) {
        currentVisitors.push("")
      }
    } else if (count < currentVisitors.length) {
      currentVisitors.splice(count)
    }
    setFormData({ ...formData, personCount: count, visitors: currentVisitors })
  }

  const updateVisitor = (index: number, value: string) => {
    const newVisitors = [...formData.visitors]
    newVisitors[index] = value
    setFormData({ ...formData, visitors: newVisitors })
  }

  const removeVisitor = (index: number) => {
    const newVisitors = formData.visitors.filter((_, i) => i !== index)
    setFormData({
      ...formData,
      visitors: newVisitors.length > 0 ? newVisitors : [""],
      personCount: Math.max(1, newVisitors.length),
    })
  }

  const addVisitor = () => {
    setFormData({
      ...formData,
      visitors: [...formData.visitors, ""],
      personCount: formData.visitors.length + 1,
    })
  }

  const exportVisitors = () => {
    const validVisitors = formData.visitors.filter((v) => v.trim() !== "")
    if (validVisitors.length === 0) return

    // CSV with header
    const csvContent = "ФИО\n" + validVisitors.map((v) => `"${v.replace(/"/g, '""')}"`).join("\n")
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "visitors.csv"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const importVisitors = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      if (content) {
        let text = content
        // Убираем BOM если есть
        if (text.charCodeAt(0) === 0xfeff) {
          text = text.slice(1)
        }

        const lines = text.split(/\r?\n/)

        // Проверяем первую строку - если это заголовок, пропускаем
        const firstLine = lines[0]?.trim().toLowerCase() || ""
        const isHeader =
          firstLine === "фио" || firstLine === '"фио"' || firstLine.includes("name") || firstLine.includes("имя")
        const startIndex = isHeader ? 1 : 0

        const importedVisitors = lines
          .slice(startIndex)
          .map((line) => {
            let value = line.trim()
            // Убираем окружающие кавычки
            if (value.startsWith('"') && value.endsWith('"')) {
              value = value.slice(1, -1)
            }
            // Заменяем двойные кавычки на одинарные
            value = value.replace(/""/g, '"')
            return value
          })
          .filter((line) => line !== "")

        if (importedVisitors.length > 0) {
          setFormData({
            ...formData,
            visitors: importedVisitors,
            personCount: importedVisitors.length,
          })
        }
      }
    }
    reader.readAsText(file, "UTF-8")
    event.target.value = ""
  }

  const handleAdd = () => {
    const validVisitors = formData.visitors.filter((v) => v.trim() !== "")
    onAdd({
      date: formData.date,
      personCount: formData.personCount,
      contactName: formData.contactName,
      contactPhone: formData.contactPhone || undefined,
      contactEmail: formData.contactEmail || undefined,
      notes: formData.notes || undefined,
      visitors: validVisitors.length > 0 ? validVisitors : undefined,
    })
    resetForm()
    setIsAddOpen(false)
  }

  const handleUpdate = () => {
    if (editingRegistration) {
      const validVisitors = formData.visitors.filter((v) => v.trim() !== "")
      onUpdate({
        ...editingRegistration,
        date: formData.date,
        personCount: formData.personCount,
        contactName: formData.contactName,
        contactPhone: formData.contactPhone || undefined,
        contactEmail: formData.contactEmail || undefined,
        notes: formData.notes || undefined,
        visitors: validVisitors.length > 0 ? validVisitors : undefined,
      })
      setEditingRegistration(null)
      resetForm()
    }
  }

  const openEditDialog = (registration: Registration) => {
    setEditingRegistration(registration)
    const visitors =
      registration.visitors && registration.visitors.length > 0
        ? registration.visitors
        : Array(registration.personCount).fill("")

    setFormData({
      date: registration.date,
      personCount: registration.personCount,
      contactName: registration.contactName,
      contactPhone: registration.contactPhone || "",
      contactEmail: registration.contactEmail || "",
      notes: registration.notes || "",
      visitors: visitors,
    })
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  const totalPersons = registrations.reduce((sum, r) => sum + r.personCount, 0)

  const VisitorsListDialog = () => (
    <Dialog open={viewingVisitors !== null} onOpenChange={() => setViewingVisitors(null)}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Список посетителей</DialogTitle>
          <DialogDescription>{viewingVisitors?.length || 0} человек</DialogDescription>
        </DialogHeader>
        <div className="space-y-2 max-h-[400px] overflow-y-auto">
          {viewingVisitors && viewingVisitors.length > 0 ? (
            viewingVisitors.map((visitor, index) => (
              <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-muted">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                  {index + 1}
                </span>
                <span className="flex-1">{visitor}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">Список посетителей не указан</p>
          )}
        </div>
        <DialogFooter>
          <Button onClick={() => setViewingVisitors(null)}>Закрыть</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  const VisitorsFormSection = ({ inputRef }: { inputRef: React.RefObject<HTMLInputElement | null> }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <Label>ФИО посетителей</Label>
        <div className="flex items-center gap-2">
          <input type="file" ref={inputRef} accept=".csv" onChange={importVisitors} className="hidden" />
          <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-1" />
            Импорт CSV
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={exportVisitors}
            disabled={formData.visitors.filter((v) => v.trim() !== "").length === 0}
          >
            <Download className="h-4 w-4 mr-1" />
            Экспорт CSV
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={addVisitor}>
            <Plus className="h-4 w-4 mr-1" />
            Добавить
          </Button>
        </div>
      </div>
      <div className="space-y-2 max-h-[200px] overflow-y-auto border rounded-lg p-3">
        {formData.visitors.map((visitor, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-muted text-xs font-semibold">
              {index + 1}
            </span>
            <Input
              value={visitor}
              onChange={(e) => updateVisitor(index, e.target.value)}
              placeholder={`ФИО посетителя ${index + 1}`}
              className="flex-1"
            />
            {formData.visitors.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeVisitor(index)}
                className="shrink-0"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-semibold">Записи</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>
              Всего: {registrations.length} записей, {totalPersons} человек
            </span>
          </div>
        </div>

        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="mr-2 h-4 w-4" />
              Добавить запись
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Новая запись</DialogTitle>
              <DialogDescription>Добавьте информацию о новой записи на мероприятие</DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Дата записи</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="personCount">Количество человек</Label>
                  <Input
                    id="personCount"
                    type="number"
                    min="1"
                    value={formData.personCount}
                    onChange={(e) => updateVisitorCount(Number.parseInt(e.target.value) || 1)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactName">Контактное лицо</Label>
                <Input
                  id="contactName"
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                  placeholder="ФИО или название организации"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactPhone">Телефон</Label>
                  <Input
                    id="contactPhone"
                    type="tel"
                    value={formData.contactPhone}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    placeholder="+7 (999) 123-45-67"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactEmail">Email</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    placeholder="email@example.ru"
                  />
                </div>
              </div>

              <VisitorsFormSection inputRef={fileInputRef} />

              <div className="space-y-2">
                <Label htmlFor="notes">Примечания</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Дополнительная информация..."
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>
                Отмена
              </Button>
              <Button onClick={handleAdd} disabled={!formData.contactName}>
                Добавить
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {registrations.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-8 text-center">
          <Users className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium">Нет записей</h3>
          <p className="mt-2 text-sm text-muted-foreground">Добавьте первую запись на это мероприятие</p>
        </div>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Дата записи</TableHead>
                <TableHead className="text-center">Кол-во</TableHead>
                <TableHead>Контактное лицо</TableHead>
                <TableHead>Посетители</TableHead>
                <TableHead>Телефон</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Примечания</TableHead>
                <TableHead className="w-[100px]">Действия</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {registrations.map((registration) => (
                <TableRow key={registration.id}>
                  <TableCell className="font-medium">{formatDate(registration.date)}</TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold">
                      {registration.personCount}
                    </span>
                  </TableCell>
                  <TableCell>{registration.contactName}</TableCell>
                  <TableCell>
                    {registration.visitors && registration.visitors.length > 0 ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-2"
                        onClick={() => setViewingVisitors(registration.visitors || [])}
                      >
                        <Eye className="h-4 w-4" />
                        Показать ({registration.visitors.length})
                      </Button>
                    ) : (
                      <span className="text-muted-foreground text-sm">Не указано</span>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{registration.contactPhone || "—"}</TableCell>
                  <TableCell className="text-muted-foreground">{registration.contactEmail || "—"}</TableCell>
                  <TableCell className="text-muted-foreground max-w-[200px] truncate">
                    {registration.notes || "—"}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Dialog
                        open={editingRegistration?.id === registration.id}
                        onOpenChange={(open) => !open && setEditingRegistration(null)}
                      >
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="icon" onClick={() => openEditDialog(registration)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Редактировать запись</DialogTitle>
                            <DialogDescription>Измените информацию о записи</DialogDescription>
                          </DialogHeader>

                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="edit-date">Дата записи</Label>
                                <Input
                                  id="edit-date"
                                  type="date"
                                  value={formData.date}
                                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-personCount">Количество человек</Label>
                                <Input
                                  id="edit-personCount"
                                  type="number"
                                  min="1"
                                  value={formData.personCount}
                                  onChange={(e) => updateVisitorCount(Number.parseInt(e.target.value) || 1)}
                                />
                              </div>
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="edit-contactName">Контактное лицо</Label>
                              <Input
                                id="edit-contactName"
                                value={formData.contactName}
                                onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="edit-contactPhone">Телефон</Label>
                                <Input
                                  id="edit-contactPhone"
                                  type="tel"
                                  value={formData.contactPhone}
                                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-contactEmail">Email</Label>
                                <Input
                                  id="edit-contactEmail"
                                  type="email"
                                  value={formData.contactEmail}
                                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                                />
                              </div>
                            </div>

                            <VisitorsFormSection inputRef={editFileInputRef} />

                            <div className="space-y-2">
                              <Label htmlFor="edit-notes">Примечания</Label>
                              <Textarea
                                id="edit-notes"
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                              />
                            </div>
                          </div>

                          <DialogFooter>
                            <Button variant="outline" onClick={() => setEditingRegistration(null)}>
                              Отмена
                            </Button>
                            <Button onClick={handleUpdate} disabled={!formData.contactName}>
                              Сохранить
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Удалить запись?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Это действие нельзя отменить. Запись будет удалена навсегда.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Отмена</AlertDialogCancel>
                            <AlertDialogAction onClick={() => onDelete(registration.id)}>Удалить</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <VisitorsListDialog />
    </div>
  )
}
