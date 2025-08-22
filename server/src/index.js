// Basic Express server for Basti Ki Pathshala
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// middlewares
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

// connect to DB
connectDB();

// routes
app.use('/api/applicants', require('./routes/applicants'));

app.get('/', (req, res) => res.send({ status: 'ok', app: 'Basti Ki Pathshala API' }));

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
