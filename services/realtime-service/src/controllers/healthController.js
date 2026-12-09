function getHealth(req, res) {
  // Realtime service has no database in Day 1, so we only report service status.
  res.status(200).json({
    status: 'ok',
    service: 'realtime-service',
  });
}

module.exports = { getHealth };
