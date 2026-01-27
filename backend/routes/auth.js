const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Kiểm tra thông tin đăng nhập (Giả lập)
    if (username && password) {
        // Đăng nhập thành công: Trả về token và thông tin user mẫu
        res.json({
            success: true,
            token: "mock-jwt-token-123456",
            user: {
                username: username,
                role: "student"
            }
        });
    } else {
        res.status(401).json({
            success: false,
            message: "Thông tin đăng nhập không chính xác"
        });
    }
});

module.exports = router;
