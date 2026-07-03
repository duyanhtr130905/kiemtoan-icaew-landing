# Landing page — Kiểm toán Định hướng CCQT ICAEW CFAB (Học viện Tài chính)

Trang tĩnh 1 trang (HTML + Tailwind CDN + JS thuần), build theo đúng đặc tả trong file
guide gốc. Không cần build tool — mở thẳng `index.html` hoặc deploy nguyên thư mục.

## Cấu trúc

```
kiemtoan-icaew-landing/
├── index.html
├── css/style.css
├── js/main.js
├── assets/images/   ← thư mục chứa ảnh, xem danh sách bên dưới
├── assets/qr/        ← chứa qr-code-final.png (tạo SAU khi deploy)
└── README.md
```

## 1. Việc cần làm TRƯỚC khi ra mắt

### a. Thay ảnh (đặt đúng tên file, ảnh sẽ tự hiển thị — không cần sửa code)

| File cần thêm vào `assets/images/` | Dùng ở đâu | Kích thước khuyến nghị |
|---|---|---|
| `hero-collage.jpg` | Hero, khối lục giác lớn | 1200×1200px, <300KB |
| `campus-1.jpg` | Cổng trường / logo AOF | 800×800px, <200KB |
| `campus-2.jpg` | Tòa nhà giảng đường | 800×800px, <200KB |
| `campus-3.jpg` | Phòng học máy chiếu/điều hòa | 800×800px, <200KB |
| `campus-4.jpg` | Phòng thực hành máy tính | 800×800px, <200KB |
| `campus-5.jpg` | Thư viện trung tâm | 800×800px, <200KB |
| `campus-6.jpg` | Khuôn viên cơ sở Đức Thắng | 800×800px, <200KB |
| `student-1.jpg` → `student-3.jpg` | Ảnh chân dung sinh viên (testimonial) | 400×400px, <150KB |
| `og-image.jpg` | Ảnh hiện khi share link lên Zalo/Facebook | 1200×630px, <300KB |
| `favicon.png` | Icon tab trình duyệt | 512×512px, nền trong suốt |
| `assets/qr/qr-code-final.png` | QR ở CTA cuối trang + Footer | ≥500×500px — **chỉ tạo sau khi đã deploy**, xem mục 8 trong guide gốc |

> Ngoài danh sách gốc trong guide, trang có thêm 1 vị trí logo nhỏ ở Header/Footer
> (`.logo-mark`) hiện đang là text "AOF" — nếu muốn dùng ảnh logo thật, có thể thay
> khối này bằng thẻ `<img>` trỏ tới `assets/images/logo-aof.png` (thêm file này nếu cần).

Ảnh dùng cơ chế fallback tự động: nếu file ảnh chưa tồn tại hoặc lỗi tải, trang sẽ tự
hiện khung placeholder màu navy có ghi chú tên file — không bị vỡ layout, không cần sửa
HTML khi bạn thêm ảnh thật vào đúng đường dẫn.

### b. Thay toàn bộ token `{{...}}` (tìm-thay 1 lần trong `index.html`)

| Token | Thay bằng |
|---|---|
| `{{FORM_URL}}` | Link Google Form / Formspree đăng ký tư vấn |
| `{{HOTLINE}}` | Số điện thoại tuyển sinh thật |
| `{{EMAIL}}` | Email liên hệ tuyển sinh |
| `{{ZALO_LINK}}` | Link Zalo OA tuyển sinh |
| `{{FANPAGE_URL}}` | Link Fanpage Facebook chính thức |
| `{{SITE_URL}}` | URL chính thức sau khi deploy (dùng ở thẻ canonical + Open Graph) |
| `{{STUDENT_NAME_1..3}}` | Họ tên sinh viên được phỏng vấn |
| `{{STUDENT_ROLE_1..3}}` | Vai trò/khóa học của sinh viên |
| `{{STUDENT_QUOTE_1..3}}` | Trích dẫn thật — **không tự bịa nội dung**; nếu chưa có, giữ nhãn "Sắp cập nhật" |

### c. Nội dung cần xác nhận thêm

- Câu hỏi FAQ #3 (học phí) hiện đang để `<!-- TODO -->` — cần số liệu chính thức từ AOF.
- Timeline "Lộ trình 3.5 năm" là khung tổng quát; nếu có lịch học kỳ chi tiết hơn, nên
  cập nhật vào phần `#lo-trinh` trong `index.html`.

## 2. Trước khi in QR lên standee

1. Deploy trang (Vercel/Netlify) để có URL thật → điền vào `{{SITE_URL}}`.
2. Tạo QR màu navy/gold trỏ đúng domain cuối cùng, đặt vào `assets/qr/qr-code-final.png`.
3. Test QR bằng ≥3 điện thoại thật trước khi in.
4. Chạy Lighthouse (Performance/Accessibility/SEO ≥ 90) trên mobile.
5. Kiểm tra hiển thị ở 360px (Android) và 375px (iPhone SE).

## 3. Deploy nhanh

- Đẩy thư mục này lên GitHub repo → Import vào **Vercel** → Deploy (không cần config gì
  thêm, đây là site tĩnh HTML/Tailwind CDN).
- Hoặc kéo-thả cả thư mục vào **Netlify**.

## 4. Ghi chú kỹ thuật

- Toàn bộ số liệu, nội dung học phần, lộ trình, tuyển sinh trong trang được lấy nguyên
  văn từ tài liệu nguồn (mục 6 của guide) — không bịa thêm.
- Mã ngành `7340301` và mã xét tuyển `7340302QT10.01` được dùng thống nhất ở Hero,
  section Tuyển sinh — không dùng các biến thể cũ.
- Hiệu ứng đếm số (count-up) ở strip số liệu, accordion FAQ, menu mobile, honeycomb CFAB
  (hover trên desktop / tap trên mobile) đều dùng JS thuần trong `js/main.js`, không phụ
  thuộc framework ngoài AOS + Lucide (load qua CDN).
