const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const PORT = process.env.PORT || 3000;

// --- HTTP-сервер для раздачи клиента ---
const server = http.createServer((req, res) => {
  const filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath);
    const mime = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript',
      '.css': 'text/css'
    }[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': mime });
    res.end(data);
  });
});

// --- WebSocket-сервер ---
const wss = new WebSocket.Server({ server });

// Комнаты: roomId -> { id, players: [ws, ws], state }
const rooms = new Map();

function makeRoomId() {
  return Math.random().toString(36).slice(2, 7).toUpperCase();
}

function send(ws, msg) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(msg));
  }
}

function broadcast(room, msg) {
  room.players.forEach(p => send(p, msg));
}

// Список открытых комнат (для поиска игр)
function getOpenRooms() {
  const list = [];
  rooms.forEach(room => {
    if (room.players.length < 2) {
      list.push({
        id: room.id,
        players: room.players.length,
        max: 2,
        createdAt: room.createdAt
      });
    }
  });
  return list;
}

// Разослать всем клиентам обновлённый список комнат
function broadcastRoomsList() {
  const msg = { type: 'roomsList', rooms: getOpenRooms() };
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(msg));
    }
  });
}

wss.on('connection', ws => {
  ws.roomId = null;
  ws.playerIndex = null;

  // Сразу отправить список комнат
  send(ws, { type: 'roomsList', rooms: getOpenRooms() });

  ws.on('message', raw => {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }

    // --- Запрос списка комнат ---
    if (msg.type === 'getRooms') {
      send(ws, { type: 'roomsList', rooms: getOpenRooms() });
      return;
    }

    // --- Создать комнату ---
    if (msg.type === 'create') {
      if (ws.roomId) {
        send(ws, { type: 'error', message: 'Ты уже в комнате' });
        return;
      }
      const id = makeRoomId();
      const room = {
        id,
        players: [ws],
        createdAt: Date.now(),
        state: {
          balances: [1000, 1000],
          bet: 100,
          diceCount: 1,
          rolling: false,
          round: 0,
          history: []
        }
      };
      rooms.set(id, room);
      ws.roomId = id;
      ws.playerIndex = 0;
      send(ws, { type: 'created', roomId: id, playerIndex: 0 });
      broadcastRoomsList();
      return;
    }

    // --- Присоединиться ---
    if (msg.type === 'join') {
      if (ws.roomId) {
        send(ws, { type: 'error', message: 'Ты уже в комнате' });
        return;
      }
      const id = (msg.roomId || '').toUpperCase();
      const room = rooms.get(id);
      if (!room) {
        send(ws, { type: 'error', message: 'Комната не найдена' });
        return;
      }
      if (room.players.length >= 2) {
        send(ws, { type: 'error', message: 'Комната уже заполнена' });
        return;
      }
      room.players.push(ws);
      ws.roomId = id;
      ws.playerIndex = 1;

      // Каждому свой playerIndex
      room.players.forEach((p, idx) => {
        send(p, {
          type: 'start',
          roomId: id,
          playerIndex: idx,
          state: room.state
        });
      });
      broadcastRoomsList();
      return;
    }

    // --- Выйти из комнаты ---
    if (msg.type === 'leave') {
      leaveRoom(ws);
      return;
    }

    // --- Всё остальное требует комнаты ---
    if (!ws.roomId) return;
    const room = rooms.get(ws.roomId);
    if (!room) return;

    // --- Изменить ставку ---
    if (msg.type === 'bet') {
      if (room.state.rolling) return;
      const bet = Math.max(1, Math.min(
        msg.bet | 0,
        Math.min(room.state.balances[0], room.state.balances[1])
      ));
      room.state.bet = bet;
      broadcast(room, { type: 'betUpdate', bet });
      return;
    }

    // --- Изменить количество кубиков ---
    if (msg.type === 'diceCount') {
      if (room.state.rolling) return;
      const count = Math.max(1, Math.min(5, msg.count | 0));
      room.state.diceCount = count;
      broadcast(room, { type: 'diceCountUpdate', count });
      return;
    }

    // --- Бросок ---
    if (msg.type === 'roll') {
      if (room.state.rolling) return;
      if (room.players.length < 2) return;

      const bet = room.state.bet;
      if (bet > room.state.balances[0] || bet > room.state.balances[1]) {
        send(ws, { type: 'error', message: 'Недостаточно денег на ставку' });
        return;
      }

      room.state.rolling = true;

      const diceCount = room.state.diceCount;
      const playerVals = [];
      const enemyVals = [];
      for (let i = 0; i < diceCount; i++) {
        playerVals.push(Math.floor(Math.random() * 6) + 1);
        enemyVals.push(Math.floor(Math.random() * 6) + 1);
      }
      const playerSum = playerVals.reduce((a, b) => a + b, 0);
      const enemySum = enemyVals.reduce((a, b) => a + b, 0);

      broadcast(room, {
        type: 'rollResult',
        playerVals,
        enemyVals,
        playerSum,
        enemySum,
        bet
      });

      setTimeout(() => {
        if (playerSum > enemySum) {
          room.state.balances[0] += bet;
          room.state.balances[1] -= bet;
        } else if (playerSum < enemySum) {
          room.state.balances[0] -= bet;
          room.state.balances[1] += bet;
        }
        room.state.round++;
        room.state.rolling = false;

        const resultType = playerSum > enemySum ? 'win'
          : playerSum < enemySum ? 'lose' : 'tie';
        room.state.history.unshift({
          p: playerSum, e: enemySum, type: resultType
        });
        if (room.state.history.length > 8) room.state.history.pop();

        broadcast(room, {
          type: 'roundEnd',
          balances: room.state.balances,
          playerVals,
          enemyVals,
          playerSum,
          enemySum,
          bet,
          round: room.state.round,
          history: room.state.history
        });

        if (room.state.balances[0] <= 0 || room.state.balances[1] <= 0) {
          broadcast(room, {
            type: 'gameOver',
            winner: room.state.balances[0] <= 0 ? 1 : 0,
            balances: room.state.balances
          });
        }
      }, 1200);
      return;
    }
  });

  ws.on('close', () => {
    leaveRoom(ws);
  });
});

function leaveRoom(ws) {
  if (!ws.roomId) return;
  const room = rooms.get(ws.roomId);
  if (!room) return;

  const other = room.players.find(p => p !== ws);
  if (other) {
    send(other, { type: 'opponentLeft' });
    room.players = [other];
    other.playerIndex = 0;
    room.state = {
      balances: [1000, 1000],
      bet: 100,
      diceCount: 1,
      rolling: false,
      round: 0,
      history: []
    };
  } else {
    rooms.delete(room.id);
  }
  ws.roomId = null;
  ws.playerIndex = null;
  broadcastRoomsList();
}

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});