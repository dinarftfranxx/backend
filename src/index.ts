// src/index.ts
import 'dotenv/config'; // Load environment variables from .env file
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import router from './routes/api';

const app = express();
const PORT = 3000;

app.use(cors({
  origin: "*",
  methods: ["GET", "POST"],
})); // <-- INI YANG WAJIB
app.use(bodyParser.json());

app.use('/api', router)

// Root endpoint
app.get('/api', (req, res) => {
  res.send('Server jalan!');
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000/api");
});

