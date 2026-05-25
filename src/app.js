const express = require('express');
const path = require('path');
const authRoutes = require('./routes/auth');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(requestLogger);

// Serve frontend static files from the public folder
app.use(express.static(path.join(__dirname, '../pack')));

app.use('/api/auth', authRoutes);

app.use(errorHandler);

module.exports = app;