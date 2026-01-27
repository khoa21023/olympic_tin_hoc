const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
// Tự động phân tích JSON trong body request
app.use(express.json());

// Import các file định tuyến (Routes)
const problemsRouter = require('./routes/problems');
const submissionRouter = require('./routes/submission');
const authRouter = require('./routes/auth');

// Đăng ký các route API
app.use('/api/problems', problemsRouter);
app.use('/api/submit', submissionRouter);
app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
    res.send('OlympicPrep Backend is Running');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
