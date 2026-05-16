const express = require('express');
const router = express.Router();
const controller = require('../controllers/authController');
const roleMiddleware = require('../middleware/roleMiddleware');

router.post('/register', controller.register);
router.post('/login', controller.login);

router.get('/getuser', roleMiddleware(['ADMIN']), (req, res) => {
    try {
        res.json({ message: "Список пользователей получен. Доступ разрешен только для ADMIN" });
    } catch (e) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
});

module.exports = router;