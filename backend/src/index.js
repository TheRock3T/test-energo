import fastify from 'fastify';
import fastifyCors from '@fastify/cors';
import fastifyWebsocket from "@fastify/websocket";
const server = fastify({ logger: false });
await server.register(fastifyCors, {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Origin', 'Content-Type'],
});
await server.register(fastifyWebsocket);
server.get('/users', async (request, reply) => {
    reply.send({ message: 'test true 1' });
});
server.get('/user/edit', async (request, reply) => {
    reply.send({ message: 'test true 2' });
});
server.get('/ws', { websocket: true }, (socket, req) => {
    socket.on('open', (socket) => {
        // socket.send(JSON.stringify(server.log.info({query: req.query}, 'WS Успешно подключен')))
        console.log('test 1');
    });
    socket.on('message', message => {
        // server.log.info({payload: message.toString()})
        // socket.send('WS Лог')
        // const res = JSON.stringify({status: 200, echo: message})
        // socket.send(res)
        socket.send('hi from server');
    });
    // socket.on('close', (code, reason) => {
    //     server.log.info({code: code, reason: reason.toString()}, 'WS Отключен')
    // })
});
server.addHook('onRequest', (request, reply, done) => {
    var _a;
    console.log(request.url, new Date().toLocaleTimeString('ru-RU'));
    // if (request.url === '/users') {
    //     console.log(request.url)
    // }
    for (const client of server.websocketServer.clients) {
        if (client.readyState === WebSocket.OPEN) {
            const log = { url: request.url, method: request.method.toUpperCase(), body: (_a = request.body) !== null && _a !== void 0 ? _a : null, time: `${new Date().toLocaleDateString('ru-RU')} ${new Date().toLocaleTimeString('ru-RU')}` };
            client.send(JSON.stringify(log));
        }
    }
    done();
});
server.addHook('onResponse', (request, reply, done) => {
    var _a;
    console.log(request.url, new Date().toLocaleTimeString('ru-RU'));
    console.log('reply::::::: ', reply);
    for (const client of server.websocketServer.clients) {
        if (client.readyState === WebSocket.OPEN) {
            const log = { url: request.url, method: request.method.toUpperCase(), body: (_a = reply.raw) !== null && _a !== void 0 ? _a : null, time: `${new Date().toLocaleDateString('ru-RU')} ${new Date().toLocaleTimeString('ru-RU')}` };
            client.send(JSON.stringify(log));
        }
    }
    done();
});
server.listen({ port: 8080 }, (err, address) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log(`Server listening at ${address}`);
});
//# sourceMappingURL=index.js.map