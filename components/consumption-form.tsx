"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { ConsumptionRecord } from "@/lib/types"
import { Plus } from "lucide-react"

interface ConsumptionFormProps {
  residenceId: string
  onSubmit: (record: Omit<ConsumptionRecord, "id">) => void
}

export function ConsumptionForm({ residenceId, onSubmit }: ConsumptionFormProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    recordDate: new Date().toISOString().split("T")[0],
    waterConsumption: "",
    waterCost: "",
    energyConsumption: "",
    energyCost: "",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      residenceId,
      recordDate: formData.recordDate,
      waterConsumption: Number.parseFloat(formData.waterConsumption) || 0,
      waterCost: Number.parseFloat(formData.waterCost) || 0,
      energyConsumption: Number.parseFloat(formData.energyConsumption) || 0,
      energyCost: Number.parseFloat(formData.energyCost) || 0,
      notes: formData.notes,
    })
    setFormData({
      recordDate: new Date().toISOString().split("T")[0],
      waterConsumption: "",
      waterCost: "",
      energyConsumption: "",
      energyCost: "",
      notes: "",
    })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Novo Registro
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Adicionar Registro de Consumo</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="date">Data</Label>
            <Input
              id="date"
              type="date"
              value={formData.recordDate}
              onChange={(e) => setFormData({ ...formData, recordDate: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="waterConsumption">Água (m³)</Label>
              <Input
                id="waterConsumption"
                type="number"
                step="0.01"
                value={formData.waterConsumption}
                onChange={(e) => setFormData({ ...formData, waterConsumption: e.target.value })}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="waterCost">Custo Água (R$)</Label>
              <Input
                id="waterCost"
                type="number"
                step="0.01"
                value={formData.waterCost}
                onChange={(e) => setFormData({ ...formData, waterCost: e.target.value })}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="energyConsumption">Energia (kWh)</Label>
              <Input
                id="energyConsumption"
                type="number"
                step="0.01"
                value={formData.energyConsumption}
                onChange={(e) => setFormData({ ...formData, energyConsumption: e.target.value })}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="energyCost">Custo Energia (R$)</Label>
              <Input
                id="energyCost"
                type="number"
                step="0.01"
                value={formData.energyCost}
                onChange={(e) => setFormData({ ...formData, energyCost: e.target.value })}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Observações</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Adicione observações sobre este registro..."
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Adicionar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
