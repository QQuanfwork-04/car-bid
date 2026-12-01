# CarBid

Ứng dụng CarBid gồm frontend React/Vite và backend Express/MongoDB. Hướng dẫn dưới đây dành cho môi trường phát triển local trên Windows với PowerShell.

## Chạy frontend và backend trên cùng máy

### 1. Chuẩn bị MongoDB

Cài Docker Desktop và khởi động MongoDB:

```powershell
docker run -d --name carbid-mongo -p 27017:27017 mongo:7
```

Nếu container `carbid-mongo` đã tồn tại, khởi động lại bằng `docker start carbid-mongo`.

### 2. Cấu hình và chạy backend

Mở terminal tại thư mục gốc của repository:

```powershell
Set-Location server
npm install
Copy-Item .env.example .env
```

Tạo secret riêng trên máy của bạn:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Mở `server/.env` bằng trình soạn thảo văn bản, thay giá trị `JWT_SECRET` bằng chuỗi vừa tạo rồi lưu. `JWT_SECRET` phải dài ít nhất 32 ký tự; nếu thiếu hoặc ngắn hơn, backend sẽ không khởi động. Không gửi secret qua chat hoặc commit file `.env` (file này đã được ignore).

Sau khi MongoDB đã chạy và `.env` đã được cấu hình:

```powershell
npm run seed
npm run dev
```

Backend chạy tại `http://localhost:4000`. Tài liệu API: `http://localhost:4000/api/docs`.

### 3. Chạy frontend

Giữ backend đang chạy. Mở terminal PowerShell khác tại thư mục gốc của repository:

```powershell
npm install
npm run dev
```

Frontend chạy tại `http://localhost:5173`.

## Tài liệu backend

Xem [server/README.md](./server/README.md) để biết các lệnh backend, scripts và API.
