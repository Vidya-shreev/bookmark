const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const userRoutes = require('./routes/userRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const bookmarkRoutes = require('./routes/bookmarkRoutes');


const app = express();

// Connect DB
connectDB();

// Middleware
app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send("Server is running");
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/bookmarks', bookmarkRoutes);


app.listen(5000, () => {
  console.log("Server running on port 5000");
});