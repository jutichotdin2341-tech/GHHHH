const io = require('socket.io')(3000, {
  cors: { origin: "*" }
});

const rooms = {};

io.on('connection', (socket) => {
  // เมื่อมีผู้เล่นสร้างห้อง
  socket.on('createRoom', (roomId) => {
    socket.join(roomId);
    rooms[roomId] = { players: {} };
    rooms[roomId].players[socket.id] = { x: 800, y: 500 };
  });

  // เมื่อผู้เล่นขยับตัว
  socket.on('move', (data) => {
    const { roomId, x, y } = data;
    if (rooms[roomId] && rooms[roomId].players[socket.id]) {
      rooms[roomId].players[socket.id].x = x;
      rooms[roomId].players[socket.id].y = y;
      // ส่งพิกัดใหม่ให้ทุกคนในห้องเดียวกันยกเว้นตัวเอง
      socket.to(roomId).emit('playerMoved', { id: socket.id, x, y });
    }
  });
});
