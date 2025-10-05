"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { Tenant, Residence, Neighborhood } from "@/lib/types"
import { Plus } from "lucide-react"

interface TenantFormProps {
  residences: Residence[]
  neighborhoods: Neighborhood[]
  onSubmit: (tenant: Omit<Tenant, "id">) => void
}

export function TenantForm({ residences, neighborhoods, onSubmit }: TenantFormProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    cpf: "",
    email: "",
    phone: "",
    residenceId: "none", // Updated default value to be a non-empty string
    moveInDate: new Date().toISOString().split("T")[0],
    moveOutDate: "",
    status: "active" as const,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      residenceId: formData.residenceId === "none" ? null : formData.residenceId, // Updated condition to handle "none" value
      moveOutDate: formData.moveOutDate || null,
    })
    setFormData({
      name: "",
      cpf: "",
      email: "",
      phone: "",
      residenceId: "none", // Updated default value to be a non-empty string
      moveInDate: new Date().toISOString().split("T")[0],
      moveOutDate: "",
      status: "active",
    })
    setOpen(false)
  }

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 11) {
      return numbers
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2")
    }
    return value
  }

  const getNeighborhoodName = (neighborhoodId: string) => {
    return neighborhoods.find((n) => n.id === neighborhoodId)?.name || ""
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Novo Inquilino
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Adicionar Inquilino</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome Completo</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cpf">CPF</Label>
            <Input
              id="cpf"
              value={formData.cpf}
              onChange={(e) => setFormData({ ...formData, cpf: formatCPF(e.target.value) })}
              placeholder="000.000.000-00"
              maxLength={14}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="(00) 00000-0000"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="residence">Residência</Label>
            <Select
              value={formData.residenceId}
              onValueChange={(value) => setFormData({ ...formData, residenceId: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione a residência (opcional)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Nenhuma</SelectItem> {/* Updated value prop to be a non-empty string */}
                {residences.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.address} - {getNeighborhoodName(r.neighborhoodId)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="moveInDate">Data de Entrada</Label>
              <Input
                id="moveInDate"
                type="date"
                value={formData.moveInDate}
                onChange={(e) => setFormData({ ...formData, moveInDate: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="moveOutDate">Data de Saída</Label>
              <Input
                id="moveOutDate"
                type="date"
                value={formData.moveOutDate}
                onChange={(e) => setFormData({ ...formData, moveOutDate: e.target.value })}
              />
            </div>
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
