import type {FastifyInstance} from 'fastify'
import {LogsService} from './logs.service.ts'
import type {WebSocket} from '@fastify/websocket'

export async function logsModule(fastify: FastifyInstance) {
    const service = new LogsService(fastify.mysql, fastify)
    
    fastify.get('/ws', {websocket: true}, (socket) => {
        socket.on('open', (socket: WebSocket) => {
            socket.send('WS Подключен')
        })
        
        socket.on('message', message => {
            socket.send('ping')
        })
        
        socket.on('close', (code, reason) => {
            socket.send('WS Отключен')
        })
    })
    
    fastify.addHook('onSend', async (request, reply, payload) => {
        if (request.url.startsWith('/ws') || request.method === 'OPTIONS') {
            return payload
        }
        
        let response: unknown = null
        
        if (typeof payload === 'string' && payload.length > 0) {
            try {
                response = JSON.parse(payload)
            } catch {
                response = payload
            }
        }
        
        const now = new Date()
        
        try {
            await service.create({
                url: request.url,
                method: request.method.toUpperCase(),
                statusCode: reply.statusCode,
                body: request.body ?? null,
                response,
                time: `${now.toLocaleDateString('ru-RU')} ${now.toLocaleTimeString('ru-RU')}`
            })
        } catch (err) {
            fastify.log.error(err)
        }
        
        return payload
    })
}