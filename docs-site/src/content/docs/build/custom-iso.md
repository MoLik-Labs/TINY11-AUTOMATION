---
title: Dùng ISO riêng qua JSON
description: Chỉ đổi một trường cấu hình để chạy bản Standard với nguồn ISO của bạn.
---

Dành cho bản **Standard** khi bạn có link ISO trực tiếp của riêng mình. Luồng này hoạt động riêng với lần chạy thủ công dùng Microsoft.

## Cách làm

1. Mở `config/build_config.json` trong fork của bạn.
2. Điền trường `iso_url` bằng link HTTPS trực tiếp tới tệp có đường dẫn kết thúc bằng `.iso`. Để các giá trị khác mặc định nếu không cần thay đổi.
3. Commit và push thay đổi. Workflow kiểm tra cấu hình rồi chạy build khi URL không rỗng.
4. Mở run trong Actions, xem **Summary**, và tải artifact sau khi thành công. Artifact chỉ được giữ tạm thời.

```json
{
  "iso_url": "https://example.com/windows.iso",
  "image_edition": "Pro",
  "image_index": 0,
  "language": "English",
  "skip_cleanup": false
}
```

Đây chỉ là ví dụ cấu trúc; `example.com` không phải nguồn ISO thực. Giữ các trường khác hiện có trong file, bao gồm `$schema`.

:::danger[Không commit token hoặc link riêng tư]
JSON được Git theo dõi. Mọi token trong URL có thể tồn tại trong commit và lịch sử Git dù Actions che chúng trong log. Chỉ dùng URL bạn chấp nhận lưu công khai; chế độ này chưa hỗ trợ URL qua GitHub Secret.
:::

URL phải là HTTPS công khai, không chứa thông tin đăng nhập hoặc fragment. URL trống làm job kiểm tra **bỏ qua build**, không phải lỗi. Nếu `image_index` là `0`, edition được chọn theo tên thực tế. Xem [checklist kiểm thử](../kiem-thu/).
