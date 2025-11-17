const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');
const authRouter = require('./routes/auth');
const booksRouter = require('./routes/books');

const app = express();
const PORT = 3000;
const uri = "mongodb+srv://oulahraiouu:12345678910@cluster0.iobqs.mongodb.net/?appName=Cluster0";


mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

app.use(express.json());

app.use(session({
  secret: 'mySecretKey',
  resave: false,
  saveUninitialized: true,
}));

app.use('/auth', authRouter);
app.use('/books', booksRouter);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
