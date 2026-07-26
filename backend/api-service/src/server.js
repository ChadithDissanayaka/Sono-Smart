const express = require('express');
const colors = require('colors');
const dotenv = require('dotenv').config();
const cors = require('cors');
const mongoose = require('mongoose');

const connectDB = require('../config/db');
const { errorHandler } = require('./middleware/error.middleware');
const routesV1 = require('./routes/v1');

const port = process.env.PORT || 3000;

connectDB();

const app = express();

// NOTE: limit kept at 50mb (not the default 1mb) because scan images are
// sent as base64-encoded JSON, which can be several MB per request.
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// API routes - mounted at /api (not /api/v1) to match the existing frontend
app.use('/api', routesV1);

app.get('/api/health', async (req, res) => {
    try {
        const dbState = mongoose.connection.readyState;
        const dbStatus = {
            0: 'disconnected',
            1: 'connected',
            2: 'connecting',
            3: 'disconnecting'
        }[dbState];

        await mongoose.connection.db.admin().ping();

        res.json({
            status: 'healthy',
            message: 'SonoSmart API is running',
            database: {
                status: dbStatus,
                connection: mongoose.connection.host
            }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Database connection error',
            error: error.message
        });
    }
});

// Must be registered last — it only catches errors from everything above it.
app.use(errorHandler);

app.listen(port, () => console.log(`Server is running on http://localhost:${port}`.cyan.underline));
