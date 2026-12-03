export interface CreateProductDto {
  name: string
  description?: string | null
  price: number
  stock: number
  supplierId?: string | null
}

export type UpdateProductDto = Partial<CreateProductDto>

export interface ProductResponseDto {
  id: string
  name: string
  description: string | null
  price: number
  stock: number
  supplierId: string | null
  createdAt: Date
  updatedAt: Date
}
