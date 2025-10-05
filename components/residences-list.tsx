"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Trash2, Droplet, Zap } from "lucide-react"
import type { Residence, Neighborhood } from "@/lib/types"

interface ResidencesListProps {
  residences: Residence[]
  neighborhoods: Neighborhood[]
  onDelete: (id: string) => void
  onSelectResidence: (residence: Residence) => void
}

export function ResidencesList({ residences, neighborhoods, onDelete, onSelectResidence }: ResidencesListProps) {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>("all")

  const filteredResidences = residences.filter(
    (r) => selectedNeighborhood === "all" || r.neighborhoodId === selectedNeighborhood,
  )

  const getNeighborhoodName = (id: string) => {
    return neighborhoods.find((n) => n.id === id)?.name || "N/A"
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium">Filtrar por bairro:</label>
        <Select value={selectedNeighborhood} onValueChange={setSelectedNeighborhood}>
          <SelectTrigger className="w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os bairros</SelectItem>
            {neighborhoods.map((n) => (
              <SelectItem key={n.id} value={n.id}>
                {n.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Endereço</TableHead>
              <TableHead>Bairro</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Área (m²)</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredResidences.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  Nenhuma residência encontrada
                </TableCell>
              </TableRow>
            ) : (
              filteredResidences.map((residence) => (
                <TableRow key={residence.id}>
                  <TableCell className="font-medium">{residence.address}</TableCell>
                  <TableCell>{getNeighborhoodName(residence.neighborhoodId)}</TableCell>
                  <TableCell>{residence.type}</TableCell>
                  <TableCell>{residence.areaSqm.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge variant={residence.status === "active" ? "default" : "secondary"}>
                      {residence.status === "active" ? "Ativa" : "Inativa"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" onClick={() => onSelectResidence(residence)}>
                        <Droplet className="h-4 w-4 mr-1" />
                        <Zap className="h-4 w-4 mr-1" />
                        Consumo
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => onDelete(residence.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
