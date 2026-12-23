export interface RegisterResponse{
    id: number
    email: string
    name: string
}

export interface RegisterRequest{
    name: string
    email: string
    password: string
}

export interface LoginRequest{
    email: string,
    password: string
}