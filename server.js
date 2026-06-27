require('dotenv').config();
const cors = require('cors');
const express = require('express');

const app = express();

app.use(cors());
app.use(express.json());

// DB Connection
require('./dbconnection/dbcon');

// Routes
const webRoutes = require('./routes/web');
const authRoutes = require('./routes/authRoutes');

app.use('/', webRoutes);
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});