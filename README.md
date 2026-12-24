# Thiệp mời Tiệc Giáng Sinh 2026

Trang thiệp mời của Gia đình HCQM, xem được trên điện thoại và máy tính. Trang tĩnh, không cần cài đặt: mở `index.html` là chạy.

## Sửa nội dung

| Muốn sửa | Sửa ở đâu |
| --- | --- |
| Lời mời, giờ, địa chỉ, lời chúc | `index.html` |
| Tiết mục, ban giám khảo, món ăn, câu Lời Chúa, giờ đếm ngược | `app.js`, phần "Nội dung (sửa chữ ở đây)" |
| Ảnh trong nhà | `img/` |

Dòng chữ "Gia đình HCQM" trên quả cầu tuyết nằm trong hình `img/ve/canh.webp`, sửa ở `ve/canh.js` rồi xuất lại hình.

## Hình vẽ

`ve/` chứa mã vẽ các hình trong `img/ve/`. Trang không cần thư mục này để chạy. Để xuất lại hình (cần Node và Playwright), mở máy chủ tĩnh ở cổng 8123 tại thư mục này rồi chạy `node ve/xuat.js <thư-mục-PNG>`, sau đó chuyển PNG sang WebP.
