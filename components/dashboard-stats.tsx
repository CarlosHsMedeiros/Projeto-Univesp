"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Building2, Users, UserCog, TrendingUp, Droplet, Zap } from "lucide-react"
import type { Residence, Employee, Tenant, ConsumptionRecord } from "@/lib/types"

interface DashboardStatsProps {
  residences: Residence[]
  employees: Employee[]
  tenants: Tenant[]
  consumptionRecords: ConsumptionRecord[]
}

export function DashboardStats({ residences, employees, tenants, consumptionRecords }: DashboardStatsProps) {
  const activeEmployees = employees.filter((e) => e.status === "active").length
  const activeTenants = tenants.filter((t) => t.status === "active").length

  const totalWaterConsumption = consumptionRecords
    .filter((r) => r.type === "water")
    .reduce((sum, r) => sum + r.amount, 0)

  const totalEnergyConsumption = consumptionRecords
    .filter((r) => r.type === "energy")
    .reduce((sum, r) => sum + r.amount, 0)

  const stats = [
    {
      title: "Residências",
      value: residences.length,
      icon: Building2,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Funcionários Ativos",
      value: activeEmployees,
      icon: UserCog,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      title: "Inquilinos Ativos",
      value: activeTenants,
      icon: Users,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Consumo de Água",
      value: `${totalWaterConsumption.toFixed(0)}m³`,
      icon: Droplet,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Consumo de Energia",
      value: `${totalEnergyConsumption.toFixed(0)}kWh`,
      icon: Zap,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      title: "Taxa de Ocupação",
      value: `${residences.length > 0 ? Math.round((activeTenants / residences.length) * 100) : 0}%`,
      icon: TrendingUp,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card
            key={stat.title}
            className="glass-card overflow-hidden border-border/50 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-bold text-balance text-foreground">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} rounded-xl p-3 shadow-lg`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
