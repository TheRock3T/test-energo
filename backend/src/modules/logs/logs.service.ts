import type {CreateLogDto, Log} from './logs.types.ts'
import type {MySQLPromisePool, RowDataPacket, ResultSetHeader} from '@fastify/mysql'
import type {FastifyInstance} from 'fastify'

export class LogsService {
    constructor(private readonly db: MySQLPromisePool, private readonly fastify: FastifyInstance) {
    }
    
    async create(dto: CreateLogDto): Promise<Log> {
        const bodyJson = dto.body !== null ? JSON.stringify(dto.body) : null
        const responseJson = dto.response !== null ? JSON.stringify(dto.response) : null
        
        const [result] = await this.db.execute<ResultSetHeader>(
            `INSERT INTO logs (url, method, status_code, body, response, time) VALUES (?, ?, ?, ?, ?, ?)`,
            [dto.url, dto.method, dto.statusCode, bodyJson, responseJson, dto.time]
        )
        
        const log: Log = {
            id: result.insertId,
            ...dto,
        };
        
        const formattedLog = JSON.stringify(log);
        
        for (const client of this.fastify.websocketServer.clients) {
            if (client.readyState === WebSocket.OPEN) {
                client.send(formattedLog);
            }
        }
        
        return log
    }
}