# Hướng dẫn Deploy lên Vercel

## Chuẩn bị
1. Cài đặt Node.js (nếu chưa có)
2. Cài đặt Vercel CLI:
   ```bash
   npm install -g vercel
   ```

## Deploy lên Vercel

### Option 1: Dùng Vercel CLI
```bash
# Đăng nhập Vercel
vercel login

# Deploy
vercel
```

### Option 2: Dùng GitHub + Vercel
1. Push code lên GitHub
2. Vào https://vercel.com
3. Connect GitHub repo
4. Vercel sẽ tự động deploy khi bạn push

## Cấu trúc project cho Vercel
```
├── api/
│   ├── search.js   (API endpoint /api/search)
│   └── stream.js   (API endpoint /api/stream)
├── profile-main/
│   ├── index.htm   (Static files)
│   ├── player.js
│   ├── style.css
│   └── README.md
├── vercel.json     (Config Vercel)
├── package.json
└── server.js       (Local development only)
```

## Chạy local
```bash
npm install
npm start
# Truy cập http://localhost:3000
```

## Các tính năng
- ✅ SoundCloud search integration
- ✅ Music streaming
- ✅ Profile page
- ✅ Serverless functions trên Vercel
- ✅ CORS enabled cho API

## Lưu ý
- API key của SoundCloud được tự động lấy từ trang soundcloud.com
- Có cache 1 giờ để tránh spam request
- Static files được serve từ /profile-main
