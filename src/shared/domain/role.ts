/** Roles de una persona en el sistema. */
export const Role = {
  ADMIN: 'ADMIN',
  CLIENT: 'CLIENT',
} as const

export type Role = (typeof Role)[keyof typeof Role]

export const ROLES = Object.values(Role)

export const isRole = (value: unknown): value is Role => ROLES.includes(value as Role)
