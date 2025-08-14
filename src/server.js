import express from 'express';
import path, {dirname} from 'path'
import {fileURLToPath} from 'url'
import userRoutes from './routes/userRoutes.js';
import todosRoutes from './routes/todosRoutes.js';
import authMiddleware from './middleware/authMiddleware.js'
import db from './config/db.js';

const app = express();

const PORT = process.env.PORT || 8000;

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
app.use(express.static(path.join(__dirname, '../public')))
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public', 'index.html'))
})
db(); // Connect to the database
// Middleware
app.use(express.json())
// Routes
app.use('/api/users', userRoutes);
app.use('/api/todos',authMiddleware, todosRoutes);

app.listen(PORT, () => console.log('Server is running on port : ', PORT));