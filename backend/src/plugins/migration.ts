import type {FastifyPluginAsync} from 'fastify'
import type { MySQLPromisePool } from '@fastify/mysql'
import fp from 'fastify-plugin'
import Postgrator from 'postgrator'
import path from 'node:path'

declare module 'fastify' {
    interface FastifyInstance {
        mysql: MySQLPromisePool;
    }
}

const migrationPlugin: FastifyPluginAsync = async (fastify) => {
    fastify.addHook('onReady', async () => {
        const postgrator = new Postgrator({
            migrationPattern: path.resolve(process.cwd(), 'src/migrations/*'),
            driver: 'mysql',
            database: process.env.DB_NAME || 'db_energo',
            schemaTable: 'migrations',
            execQuery: async (query: string) => {
                const [rows] = await fastify.mysql.query(query)
                return {rows: Array.isArray(rows) ? rows : []}
            }
        })
        
        try {
            const result = await postgrator.migrate()
            if (result.length === 0) {
                fastify.log.info('Миграции не требуются. База данных актуальна.')
            } else {
                fastify.log.info(`Выполнено миграций: ${result.length}`)
            }
        } catch (err) {
            fastify.log.error(err, 'Ошибка при выполнении миграций')
            throw err
        }
    })
}

export default fp(migrationPlugin, {
    name: 'migration-plugin',
    dependencies: ['@fastify/mysql']
})