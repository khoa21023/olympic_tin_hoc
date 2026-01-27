# OlympicPrep - Nền tảng Ôn luyện Olympic Tin học

OlympicPrep là ứng dụng web giúp sinh viên ôn luyện và thi thử các bài toán lập trình, được xây dựng với mục tiêu cung cấp trải nghiệm luyện tập trực quan và hiệu quả cho kỳ thi Olympic Tin học 2025.

Dự án Demo cho vị trí Thực tập sinh Lập trình Web, thể hiện kỹ năng Fullstack với Next.js và Node.js.

## Tính năng chính

- Hệ thống bài tập đa dạng: Duyệt danh sách bài tập sắp xếp theo độ khó (Dễ, Trung bình, Khó).
- Môi trường nộp bài Giả lập: Tích hợp trình soạn thảo code, mô phỏng quá trình chấm bài (Judge) và trả về kết quả thời gian thực.
- Bảng xếp hạng (Leaderboard): Theo dõi thứ hạng của các thí sinh xuất sắc nhất.
- Giao diện hiện đại: Thiết kế Dark Mode chuyên nghiệp, tối ưu trải nghiệm người dùng với Next.js App Router.
- Hệ thống xác thực: Luồng đăng nhập người dùng (Simulation).

## Công nghệ sử dụng

### Frontend
- Next.js 14 (App Router): Framework React hiện đại cho SEO và hiệu suất cao.
- TypeScript: Đảm bảo type-safety và dễ bảo trì.
- CSS Modules (Vanilla): Tùy biến giao diện linh hoạt, không phụ thuộc thư viện UI.

### Backend
- Node.js & Express: Xây dựng RESTful API xử lý dữ liệu bài tập và chấm bài.
- CORS: Cấu hình bảo mật chia sẻ tài nguyên giữa Frontend và Backend.

##  Hướng dẫn cài đặt & Chạy dự án

Yêu cầu: Đã cài đặt [Node.js](https://nodejs.org/) trên máy.

### 1. Khởi chạy Backend (API Server)

```bash
cd backend
npm install
npm run dev
# Server sẽ chạy tại: http://localhost:5000
```

### 2. Khởi chạy Frontend (Ứng dụng)

```bash
cd frontend
npm install
npm run dev
# Mở trình duyệt tại: http://localhost:3000
```

## Cấu trúc dự án

```
olympic-prep/
├── frontend/             # Mã nguồn Next.js
│   ├── app/              # App Router (Pages & Layouts)
│   ├── components/       # Các component tái sử dụng (Navbar, v.v.)
│   └── public/           # Tài nguyên tĩnh
│
└── backend/              # Mã nguồn Node.js Express
    ├── routes/           # Định nghĩa các API endpoint (problems, auth...)
    └── server.js         # Entry point của server
```

## Ghi chú phát triển
- Chức năng chấm bài hiện tại là phiên bản Simulation (Mô phỏng) để demo luồng tương tác Frontend-Backend.
- Dự án ưu tiên sử dụng Standard CSS để thể hiện kỹ năng nền tảng vững chắc.

---