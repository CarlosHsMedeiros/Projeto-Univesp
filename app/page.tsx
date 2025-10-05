"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ResidenceForm } from "@/components/residence-form"
import { ResidencesList } from "@/components/residences-list"
import { ConsumptionForm } from "@/components/consumption-form"
import { ConsumptionList } from "@/components/consumption-list"
import { EmployeeForm } from "@/components/employee-form"
import { EmployeesList } from "@/components/employees-list"
import { TenantForm } from "@/components/tenant-form"
import { TenantsList } from "@/components/tenants-list"
import { DashboardStats } from "@/components/dashboard-stats"
import {
  getNeighborhoods,
  getResidences,
  saveResidences,
  getConsumptionRecords,
  saveConsumptionRecords,
  getEmployees,
  saveEmployees,
  getTenants,
  saveTenants,
} from "@/lib/storage"
import type { Residence, Neighborhood, ConsumptionRecord, Employee, Tenant } from "@/lib/types"
import { Building2, Users, UserCog, Droplet, ArrowLeft, LayoutDashboard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function Home() {
  const [neighborhoods, setNeighborhoods] = useState<Neighborhood[]>([])
  const [residences, setResidences] = useState<Residence[]>([])
  const [selectedResidence, setSelectedResidence] = useState<Residence | null>(null)
  const [consumptionRecords, setConsumptionRecords] = useState<ConsumptionRecord[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [activeTab, setActiveTab] = useState("dashboard")

  useEffect(() => {
    setNeighborhoods(getNeighborhoods())
    setResidences(getResidences())
    setConsumptionRecords(getConsumptionRecords())
    setEmployees(getEmployees())
    setTenants(getTenants())
  }, [])

  const handleAddResidence = (residenceData: Omit<Residence, "id" | "createdAt">) => {
    const newResidence: Residence = {
      ...residenceData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    const updated = [...residences, newResidence]
    setResidences(updated)
    saveResidences(updated)
  }

  const handleDeleteResidence = (id: string) => {
    const updated = residences.filter((r) => r.id !== id)
    setResidences(updated)
    saveResidences(updated)
  }

  const handleAddConsumption = (record: Omit<ConsumptionRecord, "id">) => {
    const newRecord: ConsumptionRecord = {
      ...record,
      id: Date.now().toString(),
    }
    const updated = [...consumptionRecords, newRecord]
    setConsumptionRecords(updated)
    saveConsumptionRecords(updated)
  }

  const handleDeleteConsumption = (id: string) => {
    const updated = consumptionRecords.filter((r) => r.id !== id)
    setConsumptionRecords(updated)
    saveConsumptionRecords(updated)
  }

  const handleAddEmployee = (employeeData: Omit<Employee, "id">) => {
    const newEmployee: Employee = {
      ...employeeData,
      id: Date.now().toString(),
    }
    const updated = [...employees, newEmployee]
    setEmployees(updated)
    saveEmployees(updated)
  }

  const handleDeleteEmployee = (id: string) => {
    const updated = employees.filter((e) => e.id !== id)
    setEmployees(updated)
    saveEmployees(updated)
  }

  const handleAddTenant = (tenantData: Omit<Tenant, "id">) => {
    const newTenant: Tenant = {
      ...tenantData,
      id: Date.now().toString(),
    }
    const updated = [...tenants, newTenant]
    setTenants(updated)
    saveTenants(updated)
  }

  const handleDeleteTenant = (id: string) => {
    const updated = tenants.filter((t) => t.id !== id)
    setTenants(updated)
    saveTenants(updated)
  }

  const handleSelectResidence = (residence: Residence) => {
    setSelectedResidence(residence)
    setActiveTab("consumption")
  }

  const getNeighborhoodName = (id: string) => {
    return neighborhoods.find((n) => n.id === id)?.name || "N/A"
  }

  const filteredConsumption = selectedResidence
    ? consumptionRecords.filter((r) => r.residenceId === selectedResidence.id)
    : []

  return (
    <div className="min-h-screen bg-background">
      <header className="relative overflow-hidden border-b border-border/50 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(100,150,255,0.1),transparent_50%)]" />
        <div className="container relative mx-auto px-4 py-8">
          <div className="flex flex-col items-center gap-6 lg:flex-row">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20">
              <Building2 className="h-8 w-8 text-primary-foreground" />
            </div>
            <div className="flex-1 space-y-1 text-center lg:text-left">
              <h1 className="text-3xl font-bold tracking-tight text-balance lg:text-4xl neon-text">
                Sistema de Gestão de Residências
              </h1>
              <p className="text-sm text-muted-foreground text-pretty">
                Plataforma moderna para controle de imóveis, consumo e equipes
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-card/50 backdrop-blur-sm lg:w-[700px]">
            <TabsTrigger
              value="dashboard"
              className="gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger
              value="residences"
              className="gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
            >
              <Building2 className="h-4 w-4" />
              Residências
            </TabsTrigger>
            <TabsTrigger
              value="consumption"
              className="gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
            >
              <Droplet className="h-4 w-4" />
              Consumo
            </TabsTrigger>
            <TabsTrigger
              value="employees"
              className="gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
            >
              <UserCog className="h-4 w-4" />
              Funcionários
            </TabsTrigger>
            <TabsTrigger
              value="tenants"
              className="gap-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
            >
              <Users className="h-4 w-4" />
              Inquilinos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <DashboardStats
              residences={residences}
              employees={employees}
              tenants={tenants}
              consumptionRecords={consumptionRecords}
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="glass-card overflow-hidden border-border/50 glow-border">
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5">
                  <img
                    src="/team-of-construction-workers-collaborating-on-site.jpg"
                    alt="Equipe"
                    className="h-full w-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-2xl font-bold text-foreground">Gestão de Equipe</h3>
                    <p className="text-sm text-muted-foreground">Controle completo de funcionários e inquilinos</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total de Pessoas</p>
                      <p className="text-3xl font-bold text-primary">{employees.length + tenants.length}</p>
                    </div>
                    <Button
                      onClick={() => setActiveTab("employees")}
                      className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20"
                    >
                      Ver Detalhes
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card overflow-hidden border-border/50 glow-border">
                <div className="relative h-48 bg-gradient-to-br from-secondary/20 to-secondary/5">
                  <img
                    src="/water-and-energy-meters-dashboard-monitoring.jpg"
                    alt="Consumo"
                    className="h-full w-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-2xl font-bold text-foreground">Monitoramento de Consumo</h3>
                    <p className="text-sm text-muted-foreground">Acompanhe água e energia em tempo real</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Registros de Consumo</p>
                      <p className="text-3xl font-bold text-secondary">{consumptionRecords.length}</p>
                    </div>
                    <Button
                      onClick={() => setActiveTab("consumption")}
                      className="bg-secondary/10 hover:bg-secondary/20 text-secondary border border-secondary/20"
                    >
                      Ver Detalhes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">Visão Geral das Residências</CardTitle>
                <CardDescription>Distribuição de imóveis por bairro</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {neighborhoods.map((neighborhood) => {
                    const count = residences.filter((r) => r.neighborhoodId === neighborhood.id).length
                    return (
                      <div
                        key={neighborhood.id}
                        className="flex items-center justify-between rounded-lg border border-border/50 bg-card/30 p-4 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/50"
                      >
                        <div>
                          <p className="font-medium text-foreground">{neighborhood.name}</p>
                          <p className="text-sm text-muted-foreground">{count} residências</p>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Building2 className="h-6 w-6" />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="residences">
            <Card className="glass-card border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-foreground">Gestão de Residências</CardTitle>
                    <CardDescription>Adicione, visualize e gerencie todas as residências da cidade</CardDescription>
                  </div>
                  <ResidenceForm neighborhoods={neighborhoods} onSubmit={handleAddResidence} />
                </div>
              </CardHeader>
              <CardContent>
                <ResidencesList
                  residences={residences}
                  neighborhoods={neighborhoods}
                  onDelete={handleDeleteResidence}
                  onSelectResidence={handleSelectResidence}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="consumption">
            <Card className="glass-card border-border/50">
              <CardHeader>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-foreground">Consumo de Água e Energia</CardTitle>
                      <CardDescription>Registre e acompanhe o consumo de cada residência</CardDescription>
                    </div>
                    {selectedResidence && (
                      <ConsumptionForm residenceId={selectedResidence.id} onSubmit={handleAddConsumption} />
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {selectedResidence && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedResidence(null)}
                        className="border-border/50"
                      >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Voltar
                      </Button>
                    )}
                    <div className="flex-1">
                      <Select
                        value={selectedResidence?.id || ""}
                        onValueChange={(value) => {
                          const residence = residences.find((r) => r.id === value)
                          setSelectedResidence(residence || null)
                        }}
                      >
                        <SelectTrigger className="border-border/50 bg-card/30">
                          <SelectValue placeholder="Selecione uma residência" />
                        </SelectTrigger>
                        <SelectContent>
                          {residences.map((r) => (
                            <SelectItem key={r.id} value={r.id}>
                              {r.address} - {getNeighborhoodName(r.neighborhoodId)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {selectedResidence ? (
                  <ConsumptionList records={filteredConsumption} onDelete={handleDeleteConsumption} />
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    Selecione uma residência para gerenciar o consumo
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="employees">
            <Card className="glass-card border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-foreground">Gestão de Funcionários</CardTitle>
                    <CardDescription>Cadastre e gerencie os funcionários da construtora</CardDescription>
                  </div>
                  <EmployeeForm onSubmit={handleAddEmployee} />
                </div>
              </CardHeader>
              <CardContent>
                <EmployeesList employees={employees} onDelete={handleDeleteEmployee} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tenants">
            <Card className="glass-card border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-foreground">Gestão de Inquilinos</CardTitle>
                    <CardDescription>Cadastre e gerencie os inquilinos das residências</CardDescription>
                  </div>
                  <TenantForm residences={residences} neighborhoods={neighborhoods} onSubmit={handleAddTenant} />
                </div>
              </CardHeader>
              <CardContent>
                <TenantsList
                  tenants={tenants}
                  residences={residences}
                  neighborhoods={neighborhoods}
                  onDelete={handleDeleteTenant}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
