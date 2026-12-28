import type {FastifyInstance} from 'fastify'
import {UsersService} from './users.service.ts'
import type {CreateUserDto, UpdateUserDto, UserParamsDto} from './users.types.ts'
import {createUserSchema, deleteUserSchema, getUsersSchema, updateUserSchema} from './users.schemas.ts'

export async function usersModule(fastify: FastifyInstance) {
    const service = new UsersService(fastify.mysql)
    
    fastify.get('/', {schema: getUsersSchema}, async (request, reply) => {
        return service.getAll()
    })
    
    fastify.post<{ Body: CreateUserDto }>('/', {schema: createUserSchema}, async (request, reply) => {
        return await service.create(request.body)
    })
    
    fastify.patch<{
        Params: UserParamsDto,
        Body: UpdateUserDto
    }>('/:id', {schema: updateUserSchema}, async (request, reply) => {
        return await service.update({id: request.params.id}, request.body)
    })
    
    fastify.delete<{ Body: UserParamsDto }>('/', {schema: deleteUserSchema}, async (request, reply) => {
        return await service.delete({id: request.body.id})
    })
}