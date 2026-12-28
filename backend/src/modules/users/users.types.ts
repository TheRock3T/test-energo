export interface User {
    id: number
    name: string
    surname: string
    lastname: string
    phone: string
    role: string
    created_at: Date
}

export interface CreateUserDto {
    name: string
    surname: string
    lastname: string
    phone: string
    role: string
}

export interface UpdateUserDto {
    name?: string
    surname?: string
    lastname?: string
    phone?: string
    role?: string
}

export interface UserParamsDto {
    id: number
}

export interface UserResponseDto {
    id: number | string
    name?: string
    surname?: string
    lastname?: string
    phone?: string
    role?: string
    message?: string
}