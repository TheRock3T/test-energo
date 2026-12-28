export interface Log {
    id: number;
    url: string;
    method: string;
    statusCode: number;
    body: unknown | null;
    response: unknown | null;
    time: string;
}

export type CreateLogDto = Omit<Log, 'id'>;