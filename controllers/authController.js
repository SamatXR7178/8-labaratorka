const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { username, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 7);
        const user = new User({ username, password: hashedPassword, role });
        await user.save();
        return res.json({ message: "Пользователь успешно зарегистрирован" });
    } catch (e) {
        res.status(400).json({ message: 'Ошибка регистрации' });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ message: 'Пользователь не найден' });

        const validPassword = bcrypt.compareSync(password, user.password);
        if (!validPassword) return res.status(400).json({ message: 'Введен неверный пароль' });

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "24h" });
        return res.json({ token, role: user.role });
    } catch (e) {
        res.status(400).json({ message: 'Ошибка входа' });
    }
};