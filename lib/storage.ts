import type { Neighborhood, Residence, Employee, Tenant, ConsumptionRecord } from "./types"

const STORAGE_KEYS = {
  NEIGHBORHOODS: "construction_neighborhoods",
  RESIDENCES: "construction_residences",
  EMPLOYEES: "construction_employees",
  TENANTS: "construction_tenants",
  CONSUMPTION: "construction_consumption",
}

// Initialize with sample data
const INITIAL_NEIGHBORHOODS: Neighborhood[] = [
  { id: "1", name: "Centro" },
  { id: "2", name: "Jardim das Flores" },
  { id: "3", name: "Vila Nova" },
  { id: "4", name: "Parque Industrial" },
  { id: "5", name: "Bela Vista" },
]

const INITIAL_RESIDENCES: Residence[] = [
  {
    id: "1",
    address: "Rua das Acácias, 123",
    neighborhoodId: "1",
    type: "Apartamento",
    areaSqm: 85.5,
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    address: "Av. Principal, 456",
    neighborhoodId: "2",
    type: "Casa",
    areaSqm: 150,
    status: "active",
    createdAt: new Date().toISOString(),
  },
]

export function getNeighborhoods(): Neighborhood[] {
  if (typeof window === "undefined") return INITIAL_NEIGHBORHOODS
  const stored = localStorage.getItem(STORAGE_KEYS.NEIGHBORHOODS)
  if (!stored) {
    localStorage.setItem(STORAGE_KEYS.NEIGHBORHOODS, JSON.stringify(INITIAL_NEIGHBORHOODS))
    return INITIAL_NEIGHBORHOODS
  }
  return JSON.parse(stored)
}

export function getResidences(): Residence[] {
  if (typeof window === "undefined") return INITIAL_RESIDENCES
  const stored = localStorage.getItem(STORAGE_KEYS.RESIDENCES)
  if (!stored) {
    localStorage.setItem(STORAGE_KEYS.RESIDENCES, JSON.stringify(INITIAL_RESIDENCES))
    return INITIAL_RESIDENCES
  }
  return JSON.parse(stored)
}

export function saveResidences(residences: Residence[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.RESIDENCES, JSON.stringify(residences))
}

export function getEmployees(): Employee[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEYS.EMPLOYEES)
  return stored ? JSON.parse(stored) : []
}

export function saveEmployees(employees: Employee[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees))
}

export function getTenants(): Tenant[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEYS.TENANTS)
  return stored ? JSON.parse(stored) : []
}

export function saveTenants(tenants: Tenant[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.TENANTS, JSON.stringify(tenants))
}

export function getConsumptionRecords(): ConsumptionRecord[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEYS.CONSUMPTION)
  return stored ? JSON.parse(stored) : []
}

export function saveConsumptionRecords(records: ConsumptionRecord[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.CONSUMPTION, JSON.stringify(records))
}
