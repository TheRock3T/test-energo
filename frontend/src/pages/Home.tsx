import {useEffect, useState} from 'react'
import type {ContentItem, LogItem} from '../types'
import heroImg from '../assets/hero.png'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import {requestCreate, requestData, requestDelete, requestEditRole} from '../api/items.api.ts'
import {WS_URL} from '../config/env.ts'

const Home = () => {
    const [data, setData] = useState<ContentItem[]>([])
    const [logs, setLogs] = useState<LogItem[]>([])
    
    const createExampleUser = () => {
        requestCreate().then(() => {
            requestData().then(users => setData(users))
        })
    }
    
    const removeUser = (id: number | string) => {
        requestDelete(id).then(() => {
            requestData().then(users => setData(users))
        })
    }
    
    const editUser = (id: number | string) => {
        const newRole = window.prompt('Введите новую роль:')
        
        if (!newRole || !newRole.trim()) return
        
        requestEditRole(id, newRole).then(() => {
            requestData().then(users => setData(users))
        })
    }
    
    useEffect(() => {
        const ws = new WebSocket(`${WS_URL}`)
        
        ws.addEventListener('open', () => {
            console.log('ws opened')
        })
        
        ws.addEventListener('message', async (event) => {
            const newLog: LogItem = JSON.parse(event.data)
            
            setLogs((prev) => {
                return [newLog, ...prev].slice(0, 100)
            })
        })
        
        requestData().then(users => setData(users))
    }, [])
    
    const ContentItem = (props: ContentItem) => {
        return (
            <div className="content-item">
                <div>{props?.id ?? ''}</div>
                <div>{props?.name ?? ''}</div>
                <div>{props?.surname ?? ''}</div>
                <div>{props?.lastname ?? ''}</div>
                <div>{props?.phone ?? ''}</div>
                <div>{props?.role ?? ''}</div>
                <div>
                    <button type="button" className="primary-button" onClick={() => editUser(props?.id)}>
                        Редактировать Роль
                    </button>
                    <button type="button" className="primary-button" onClick={() => removeUser(props?.id)}>
                        Удалить
                    </button>
                </div>
            </div>
        )
    }
    
    return (
        <div>
            <section id="center">
                <div className="hero">
                    <img src={heroImg} className="base" width="170" height="179" alt=""/>
                    <img src={reactLogo} className="framework" alt="React logo"/>
                    <img src={viteLogo} className="vite" alt="Vite logo"/>
                </div>
            </section>
            
            <section id="next-steps">
                <div id="social">
                    <h2>Логи запросов</h2>
                    <div className="content-logs">
                        {typeof logs !== 'undefined' && logs.length ? logs.map((item: LogItem) => (
                                <div key={item.id} className="content-logs--item">
                                    <div>__________________________________________________ [{item.time}]
                                        __________________________________________________</div>
                                    ({item.statusCode}): {item.method} {item.url}
                                    <div>
                                        {item.body !== null && ` | Request: ${JSON.stringify(item.body)}`}
                                    </div>
                                    <div>
                                        {item.response !== null && ` | Response: ${JSON.stringify(item.response)}`}
                                    </div>
                                    <div>
                                        __________________________________________________ []
                                        __________________________________________________
                                    </div>
                                </div>
                            ))
                            : <div className="empty-data">Логи отсутствуют</div>}
                    
                    </div>
                </div>
                <div id="docs">
                    <h2>Вывод данных</h2>
                    <div className="action-buttons">
                        <button
                            type="button"
                            className="primary-button"
                            onClick={() => createExampleUser()}
                        >
                            Создать пользователя
                        </button>
                    </div>
                    <div className="content">
                        <div className="content-header">
                            <div>ID</div>
                            <div>Имя</div>
                            <div>Фамилия</div>
                            <div>Отчество</div>
                            <div>Номер телефона</div>
                            <div>Роль</div>
                            <div>Действия</div>
                        </div>
                        {typeof data !== 'undefined' && data.length ? data.map((item: ContentItem) => (
                                <ContentItem key={item.id} {...item} />
                            ))
                            : <div className="empty-data">Данные отсутствуют</div>}
                    </div>
                </div>
            </section>
            
            <div className="ticks"></div>
            <section id="spacer"></section>
        </div>
    )
}

export default Home