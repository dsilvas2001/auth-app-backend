export interface CreateSupplierDto {
  name: string
  taxId: string
  email?: string | null
  phone?: string | null
  address?: string | null
}

export type UpdateSupplierDto = Partial<CreateSupplierDto>

export interface SupplierResponseDto {
  id: string
  name: string
  taxId: string
  email: string | null
  phone: string | null
  address: string | null
  createdAt: Date
  updatedAt: Date
}
