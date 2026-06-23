const { createLogger, format, transports } = require('winston');
const { combine, timestamp, printf, colorize, errors } = format;

const logFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} ${level}: ${stack || message}`;
});

const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(errors({ stack: true }), timestamp(), logFormat),
  transports: [
    new transports.Console({ format: combine(colorize(), timestamp(), logFormat) }),
    new transports.File({ filename: 'logs/error.log', level: 'error' }),
    new transports.File({ filename: 'logs/combined.log' })
  ],
  exitOnError: false
});

module.exports = logger;

// Provide a createLogger helper for CommonJS consumers that expect a
// named export (compatibility with the TypeScript `logger.ts` API).
module.exports.createLogger = function (scope) {
  return logger.child({ scope });
};
