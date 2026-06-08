// Logger utility
const getTimestamp = () => new Date().toISOString();

const logger = {
  info: (message, data = '') => {
    console.log(`[${getTimestamp()}] INFO: ${message}`, data);
  },
  error: (message, error = '') => {
    console.error(`[${getTimestamp()}] ERROR: ${message}`, error);
  },
  warn: (message, data = '') => {
    console.warn(`[${getTimestamp()}] WARN: ${message}`, data);
  },
  debug: (message, data = '') => {
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[${getTimestamp()}] DEBUG: ${message}`, data);
    }
  }
};

module.exports = logger;
