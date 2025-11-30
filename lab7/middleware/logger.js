// middleware/logger.js
// Logs all incoming requests with time and method

const logger = (req, res, next) => {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  next();
};

module.exports = logger;
