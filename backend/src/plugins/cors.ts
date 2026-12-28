import type {FastifyInstance} from 'fastify'
import fp from 'fastify-plugin'
import fastifyCors from '@fastify/cors'

module.exports = fp(async (fastify: FastifyInstance) => {
    fastify.register(fastifyCors, {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
        allowedHeaders: ['Origin', 'Content-Type']
    })
})