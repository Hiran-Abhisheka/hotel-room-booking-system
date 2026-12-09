require('dotenv').config();

const http = require('http');
const app = require('./app');
const { attachSocketServer } = require('./socket');

const port = process.env.PORT || 4003;

// Create a plain HTTP server so Socket.IO can share it with Express.
const server = http.createServer(app);

// Keep Socket.IO setup in its own file so it can be swapped for ws later.
attachSocketServer(server);

server.listen(port, () => {
  console.log(`[realtime-service] Listening on port ${port}`);
});
