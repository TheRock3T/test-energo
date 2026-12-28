export interface ContentItem {
    id: number | string
    name: string
    surname: string
    lastname: string
    phone: string
    role: string
}

export interface LogItem {
    id: number
    url: string
    method: string
    statusCode: number
    body: unknown | null
    response: unknown | null
    time: string
}