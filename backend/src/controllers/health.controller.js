import mongoose from 'mongoose';

export const getHealth = (req, res) => {
  const dbStatusMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  const dbState = mongoose.connection.readyState;
  const dbStatus = dbStatusMap[dbState] || 'unknown';

  res.status(200).json({
    status: 'ok',
    project: 'PANELVERSE API',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    services: {
      server: 'running',
      database: dbStatus,
      environment: process.env.NODE_ENV || 'development',
    },
  });
};
