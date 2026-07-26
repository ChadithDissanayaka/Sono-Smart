const log4js = require('log4js');
const path = require('path');

// Logger configuration. File paths inside log4jsconf.json are relative to
// the process working directory (where you run `node`/`npm start` from),
// not relative to this file.
log4js.configure(path.join(__dirname, 'log4jsconf.json'));
const logger = log4js.getLogger();

// Convention used throughout controllers/middleware:
//   logger.trace("[fileName] :: functionName() : Start");
//   logger.error("[fileName] :: functionName() : <what went wrong>");
//   logger.trace("[fileName] :: functionName() : End");
logger.level = process.env.NODE_ENV === 'production' ? 'INFO' : 'TRACE';

module.exports = logger;
