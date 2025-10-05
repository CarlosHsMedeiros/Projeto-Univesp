export interface Neighborhood {
  id: string
  name: string
}

export interface Residence {
  id: string
  address: string
  neighborhoodId: string
  type: string
  areaSqm: number
  status: "active" | "inactive"
  createdAt: string
}

export interface Employee {
  id: string
  name: string
  cpf: string
  email: string
  phone: string
  position: string
  hireDate: string
  status: "active" | "inactive"
}

export interface Tenant {
  id: string
  name: string
  cpf: string
  email: string
  phone: string
  residenceId: string | null
  moveInDate: string
  moveOutDate: string | null
  status: "active" | "inactive"
}

export interface ConsumptionRecord {
  id: string
  residenceId: string
  recordDate: string
  waterConsumption: number
  waterCost: number
  energyConsumption: number
  energyCost: number
  notes: string
}
