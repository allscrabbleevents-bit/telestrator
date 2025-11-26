// server.js — simple relay WebSocket server
// Install: npm install ws
const WebSocket = require('ws');
const PORT = process.env.PORT || 8765;

const wss = new WebSocket.Server({ port: PORT });
console.log(`WebSocket server running on port ${PORT}`);

let clients = new Set();

wss.on('connection', ws => {
    console.log('New client connected');
    clients.add(ws);

    ws.on('message', message => {
        // Broadcast to all other clients
        for (let client of clients) {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        }
    });

    ws.on('close', () => {
        clients.delete(ws);
        console.log('Client disconnected');
    });
});
