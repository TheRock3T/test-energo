import fastify from 'fastify'
import fastifyMysql from '@fastify/mysql'
import fastifyWebsocket from '@fastify/websocket'

import migrationPlugin from './plugins/migration.ts'
import {usersModule} from './modules/users/users.routes.ts'
import {logsModule} from './modules/logs/logs.routes.ts'

const server = fastify({logger: true})

await server.register(fastifyMysql, {
    promise: true,
    host: process.env.DB_HOST || 'db_host',
    port: Number(process.env.DB_PORT) || 3306,
    database: process.env.DB_NAME || 'db_energo',
    user: process.env.DB_USER || 'db_user',
    password: process.env.DB_PASSWORD || 'db_password',
    allowPublicKeyRetrieval: true
})

await server.register(fastifyWebsocket)
await server.register(migrationPlugin)
await server.register(async (app) => {
    await logsModule(app)
    await app.register(usersModule, {prefix: '/users'})
})

server.listen({port: 8080, host: '0.0.0.0'}, (err, address) => {
    if (err) {
        console.error(err)
        process.exit(1)
    }
    console.log(`Server listening at ${address}`)
})