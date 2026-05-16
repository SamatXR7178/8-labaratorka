require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const authRouter = require('./routes/authRouter'); // Импортируем роутер

const app = express();
app.use(express.json());

// Подключаем все пути из файла authRouter к префиксу /auth
app.use('/auth', authRouter); 

const start = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        app.listen(process.env.PORT, () => console.log(`Server started on port ${process.env.PORT}`));
    } catch (e) {
        console.log(e);
    }
};

start();