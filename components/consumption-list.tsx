"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Trash2, Droplet, Zap } from "lucide-react"
import type { ConsumptionRecord } from "@/lib/types"

interface ConsumptionListProps {
  records: ConsumptionRecord[]
  onDelete: (id: string) => void
}

export function ConsumptionList({ records, onDelete }: ConsumptionListProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR")
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  const sortedRecords = [...records].sort((a, b) => new Date(b.recordDate).getTime() - new Date(a.recordDate).getTime())

  const totalWaterCost = records.reduce((sum, r) => sum + r.waterCost, 0)
  const totalEnergyCost = records.reduce((sum, r) => sum + r.energyCost, 0)
  const totalWaterConsumption = records.reduce((sum, r) => sum + r.waterConsumption, 0)
  const totalEnergyConsumption = records.reduce((sum, r) => sum + r.energyConsumption, 0)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300 mb-1">
            <Droplet className="h-4 w-4" />
            <span className="text-sm font-medium">Água Total</span>
          </div>
          <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{totalWaterConsumption.toFixed(2)} m³</p>
          <p className="text-sm text-blue-600 dark:text-blue-400">{formatCurrency(totalWaterCost)}</p>
        </div>

        <div className="bg-amber-50 dark:bg-amber-950 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 mb-1">
            <Zap className="h-4 w-4" />
            <span className="text-sm font-medium">Energia Total</span>
          </div>
          <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">
            {totalEnergyConsumption.toFixed(2)} kWh
          </p>
          <p className="text-sm text-amber-600 dark:text-amber-400">{formatCurrency(totalEnergyCost)}</p>
        </div>

        <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-300 mb-1">
            <span className="text-sm font-medium">Custo Total</span>
          </div>
          <p className="text-2xl font-bold text-green-900 dark:text-green-100">
            {formatCurrency(totalWaterCost + totalEnergyCost)}
          </p>
          <p className="text-sm text-green-600 dark:text-green-400">{records.length} registros</p>
        </div>

        <div className="bg-purple-50 dark:bg-purple-950 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
          <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 mb-1">
            <span className="text-sm font-medium">Média Mensal</span>
          </div>
          <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
            {formatCurrency(records.length > 0 ? (totalWaterCost + totalEnergyCost) / records.length : 0)}
          </p>
          <p className="text-sm text-purple-600 dark:text-purple-400">por registro</p>
        </div>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Data</TableHead>
              <TableHead>Água (m³)</TableHead>
              <TableHead>Custo Água</TableHead>
              <TableHead>Energia (kWh)</TableHead>
              <TableHead>Custo Energia</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Observações</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedRecords.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-muted-foreground">
                  Nenhum registro de consumo encontrado
                </TableCell>
              </TableRow>
            ) : (
              sortedRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{formatDate(record.recordDate)}</TableCell>
                  <TableCell>{record.waterConsumption.toFixed(2)}</TableCell>
                  <TableCell>{formatCurrency(record.waterCost)}</TableCell>
                  <TableCell>{record.energyConsumption.toFixed(2)}</TableCell>
                  <TableCell>{formatCurrency(record.energyCost)}</TableCell>
                  <TableCell className="font-semibold">
                    {formatCurrency(record.waterCost + record.energyCost)}
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate">{record.notes || "-"}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="destructive" onClick={() => onDelete(record.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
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
