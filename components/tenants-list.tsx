"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trash2, Search, Home } from "lucide-react"
import type { Tenant, Residence, Neighborhood } from "@/lib/types"
import { useState } from "react"

interface TenantsListProps {
  tenants: Tenant[]
  residences: Residence[]
  neighborhoods: Neighborhood[]
  onDelete: (id: string) => void
}

export function TenantsList({ tenants, residences, neighborhoods, onDelete }: TenantsListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const filteredTenants = tenants.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.cpf.includes(searchTerm) ||
      t.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || t.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "-"
    return new Date(dateString).toLocaleDateString("pt-BR")
  }

  const getResidenceInfo = (residenceId: string | null) => {
    if (!residenceId) return "Sem residência"
    const residence = residences.find((r) => r.id === residenceId)
    if (!residence) return "N/A"
    const neighborhood = neighborhoods.find((n) => n.id === residence.neighborhoodId)
    return `${residence.address} - ${neighborhood?.name || "N/A"}`
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome, CPF ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os status</SelectItem>
            <SelectItem value="active">Ativos</SelectItem>
            <SelectItem value="inactive">Inativos</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>CPF</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead>Residência</TableHead>
              <TableHead>Entrada</TableHead>
              <TableHead>Saída</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTenants.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center text-muted-foreground">
                  {searchTerm || filterStatus !== "all" ? "Nenhum inquilino encontrado" : "Nenhum inquilino cadastrado"}
                </TableCell>
              </TableRow>
            ) : (
              filteredTenants.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell className="font-medium">{tenant.name}</TableCell>
                  <TableCell>{tenant.cpf}</TableCell>
                  <TableCell>{tenant.email}</TableCell>
                  <TableCell>{tenant.phone}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {tenant.residenceId && <Home className="h-4 w-4 text-muted-foreground" />}
                      <span className="text-sm">{getResidenceInfo(tenant.residenceId)}</span>
                    </div>
                  </TableCell>
                  <TableCell>{formatDate(tenant.moveInDate)}</TableCell>
                  <TableCell>{formatDate(tenant.moveOutDate)}</TableCell>
                  <TableCell>
                    <Badge variant={tenant.status === "active" ? "default" : "secondary"}>
                      {tenant.status === "active" ? "Ativo" : "Inativo"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="destructive" onClick={() => onDelete(tenant.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Total: {filteredTenants.length} inquilino{filteredTenants.length !== 1 ? "s" : ""}
        </span>
        <div className="flex gap-4">
          <span>Ativos: {filteredTenants.filter((t) => t.status === "active").length}</span>
          <span>Com residência: {filteredTenants.filter((t) => t.residenceId).length}</span>
        </div>
      </div>
    </div>
  )
}
