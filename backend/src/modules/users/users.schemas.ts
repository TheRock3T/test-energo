const userParams = {
    type: 'object',
    required: ['id'],
    properties: {
        id: {type: 'integer', minimum: 1}
    }
} as const

const userProperties = {
    name: {type: 'string', minLength: 2, maxLength: 50},
    surname: {type: 'string', minLength: 2, maxLength: 50},
    lastname: {type: 'string', minLength: 2, maxLength: 50},
    phone: {type: 'string', minLength: 7, maxLength: 20},
    role: {type: 'string', minLength: 2, maxLength: 30}
} as const

const userResponse = {
    type: 'object',
    properties: {
        id: {type: 'integer'},
        ...userProperties
    }
} as const

export const getUsersSchema = {
    response: {
        200: {
            type: 'array',
            items: userResponse
        }
    }
} as const

export const createUserSchema = {
    body: {
        type: 'object',
        required: ['name', 'surname', 'lastname', 'phone', 'role'],
        additionalProperties: false,
        properties: userProperties
    },
    response: {
        201: userResponse
    }
} as const

export const updateUserSchema = {
    params: userParams,
    body: {
        type: 'object',
        minProperties: 1,
        additionalProperties: false,
        properties: userProperties
    },
    response: {
        200: userResponse
    }
} as const

export const deleteUserSchema = {
    body: userParams,
    response: {
        204: {type: 'null'}
    }
} as const
