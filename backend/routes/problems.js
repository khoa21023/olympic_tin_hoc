const express = require('express');
const router = express.Router();

const problems = [
    {
        id: 1,
        title: "Tổng của Mảng",
        difficulty: "Dễ",
        description: "Cho một mảng các số nguyên, hãy tìm tổng các phần tử của nó.",
        inputFormat: "Dòng đầu tiên: N (số lượng phần tử). Dòng thứ hai: N số nguyên.",
        outputFormat: "Một số nguyên duy nhất biểu thị tổng.",
        exampleInput: "3\n1 2 3",
        exampleOutput: "6"
    },
    {
        id: 2,
        title: "Đường Đi Ngắn Nhất",
        difficulty: "Khó",
        description: "Tìm đường đi ngắn nhất trong đồ thị từ đỉnh A đến đỉnh B.",
        inputFormat: "Ma trận kề của đồ thị.",
        outputFormat: "Độ dài đường đi.",
        exampleInput: "...",
        exampleOutput: "5"
    },
    {
        id: 3,
        title: "Kiểm Tra Chuỗi Đối Xứng",
        difficulty: "Trung bình",
        description: "Kiểm tra xem một chuỗi S cho trước có phải là chuỗi đối xứng (palindrome) hay không.",
        inputFormat: "Một chuỗi S duy nhất.",
        outputFormat: "YES hoặc NO",
        exampleInput: "racecar",
        exampleOutput: "YES"
    }
];

// Lấy danh sách tất cả bài tập
router.get('/', (req, res) => {
    res.json(problems);
});

// Lấy chi tiết một bài tập theo ID
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const problem = problems.find(p => p.id === id);
    if (!problem) return res.status(404).json({ message: "Không tìm thấy bài tập" });
    res.json(problem);
});

module.exports = router;
