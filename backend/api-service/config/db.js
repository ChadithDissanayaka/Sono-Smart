const mongoose = require('mongoose');
const logger = require('../src/utils/log4jsutil');

/**
 * Connects to MongoDB using the URI defined in the environment.
 * Exits the process on failure so that orchestrators (Docker, PM2, k8s)
 * can restart the container rather than run in a half-alive state.
 */
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sonosmart');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        logger.error('[db] :: connectDB() : ' + error.message);
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
