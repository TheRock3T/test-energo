import {API_URL} from '../config/env.ts'
import {generateRandomPhone} from '../utils/generateRandomPhone.ts'

export const requestData = async () => {
    try {
        const res: Response = await fetch(`${API_URL}/users`, {
            method: 'GET',
            headers: {'Content-Type': 'application/json'},
        })
        
        if (!res.ok) {
            alert('Ошибка запроса')
            return
        }
        
        const data = await res.json()
        
        if (data) {
            return data
        }
    } catch (e) {
        alert('Ошибка отправки запроса')
        console.error('Ошибка загрузки запроса', e)
        return []
    }
}

export const requestCreate = async () => {
    try {
        const res: Response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                name: 'Иван',
                surname: 'Иванов',
                lastname: 'Иванович',
                phone: generateRandomPhone(),
                role: 'Пример'
            })
        })
        
        if (!res.ok) {
            alert('Ошибка запроса')
            console.error('Произошла ошибка на сервере')
            return
        }
        
        const data = await res.json()
        
        if (data) {
            return data
        }
    } catch (e) {
        alert('Ошибка отправки запроса')
        console.error('Ошибка отправки запроса', e)
    }
}

export const requestDelete = async (id: string | number) => {
    if (!id) return
    
    try {
        const res: Response = await fetch(`${API_URL}/users/`, {
            method: 'DELETE',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                id: id
            })
        })
        
        if (!res.ok) {
            alert('Ошибка запроса')
            return
        }
        
        const data = await res.json()
        
        if (data) {
            alert(`${data.message}, id: ${data.id}`)
            return data
        }
    } catch (e) {
        alert('Ошибка отправки запроса')
        console.error('Ошибка отправки запроса', e)
        return []
    }
}

export const requestEditRole = async (id: string | number, role: string) => {
    if (!id && !role?.length) return
    
    try {
        const res: Response = await fetch(`${API_URL}/users/${id}`, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                role: role
            })
        })
        
        if (!res.ok) {
            alert('Ошибка запроса')
            return
        }
        
        const data = await res.json()
        
        if (data) {
            alert(`id: ${data.id}, Пользователь успешно изменен`)
            return data
        }
    } catch (e) {
        alert('Ошибка отправки запроса')
        console.error('Ошибка отправки запроса', e)
        return []
    }
}