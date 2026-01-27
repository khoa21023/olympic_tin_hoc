const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
    const { problemId, code, language } = req.body;

    if (!code) {
        return res.status(400).json({ message: "No code provided" });
    }

    // Mô phỏng thời gian xử lý của server (Simulation)
    setTimeout(() => {
        // Ngẫu nhiên thành công hoặc thất bại để mô phỏng quá trình chấm bài (Judge)
        // Để demo: ta dùng logic đơn giản dựa trên độ dài code để kết quả luôn cố định (dễ test), thay vì random hoàn toàn
        // Quy tắc: Nếu độ dài chuỗi code là chẵn => Chấp nhận, Lẻ => Sai
        const isSuccess = code.length % 2 === 0;

        const result = isSuccess ? {
            status: "Chấp nhận",
            executionTime: "50ms",
            memory: "2MB"
        } : {
            status: "Sai kết quả",
            details: "Kết quả đầu ra không khớp với kỳ vọng tại Test Case 2",
            executionTime: "40ms",
            memory: "2MB"
        };

        res.json(result);
    }, 1500);
});

module.exports = router;
