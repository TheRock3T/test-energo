import type {CreateUserDto, UpdateUserDto, UserParamsDto, UserResponseDto} from './users.types.ts'
import type {MySQLPromisePool, RowDataPacket, ResultSetHeader} from '@fastify/mysql'

export class UsersService {
    constructor(private readonly db: MySQLPromisePool) {}
    
    async getAll(): Promise<UserResponseDto[]> {
        const [rows] = await this.db.query<RowDataPacket[]>(
            'SELECT id, name, surname, lastname, phone, role FROM users ORDER BY id DESC LIMIT 50'
        )
        return rows as UserResponseDto[]
    }

    async create(dto: CreateUserDto): Promise<UserResponseDto> {
        const [result] = await this.db.execute<ResultSetHeader>(
            'INSERT INTO users (name, surname, lastname, phone, role) VALUES (?, ?, ?, ?, ?)',
            [dto.name, dto.surname, dto.lastname, dto.phone, dto.role]
        )
        
        return {id: result.insertId, message: 'Пользователь успешно добавлен'}
    }
    
    async update(params: UserParamsDto, dto: UpdateUserDto): Promise<UserResponseDto> {
        const entries = Object.entries(dto).filter(([, value]) => value !== undefined)
        
        if (entries.length === 0) {
            return {id: params.id, message: 'Нужно передать хотя бы 1 поле для редактирования'}
        }
        
        const setFormattedEntries = entries.map(([key]) => `${key} = ?`).join(', ')
        const values = entries.map(([, key]) => key)
        
        const [rawResult] = await this.db.execute<ResultSetHeader>(
            `UPDATE users SET ${setFormattedEntries} WHERE id = ?`,
            [...values, params.id]
        )
        
        const result = rawResult as ResultSetHeader
        
        if (result?.affectedRows === 0) {
            return {id: params.id, message: 'Пользователь не найден'}
        }
        
        return {id: params.id, message: 'Пользователь успешно изменен'}
    }
  
    async delete(params: UserParamsDto): Promise<UserResponseDto> {
        const [rawResult] = await this.db.execute(
            'DELETE FROM users WHERE id = ?',
            [params.id]
        )
        
        const result = rawResult as ResultSetHeader
        
        if (result?.affectedRows === 0) {
            return {id: params.id, message: 'Пользователь не найден'}
        }
        
        return {id: params.id, message: 'Пользователь успешно удален'}
    }
}