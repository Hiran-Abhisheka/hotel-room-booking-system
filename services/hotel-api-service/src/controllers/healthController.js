const mongoose = require('mongoose');

function getHealth(req, res) {
  // readyState 1 means Mongoose is connected.
  const dbState = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';

  res.status(200).json({
    status: 'ok',
    service: 'hotel-api-service',
    db: dbState,
  });
}

module.exports = { getHealth };
