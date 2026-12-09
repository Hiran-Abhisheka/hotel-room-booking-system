const { Server } = require('socket.io');

function attachSocketServer(httpServer) {
  const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

  // Socket.IO needs its own CORS settings for browser connections.
  const io = new Server(httpServer, {
    cors: {
      origin: clientOrigin,
    },
  });

  io.on('connection', (socket) => {
    console.log(`[realtime-service] Socket connected: ${socket.id}`);

    socket.on('disconnect', (reason) => {
      console.log(`[realtime-service] Socket disconnected: ${socket.id} (${reason})`);
    });
  });

  // Return the io instance so future code can emit events from one place.
  return io;
}

module.exports = { attachSocketServer };
