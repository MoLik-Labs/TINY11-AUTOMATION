---
title: Build với GitHub Actions
description: Tạo bản Standard từ nguồn Microsoft và tìm artifact.
---

Luồng chạy thủ công **Build Tiny11 Standard (SafeLite)** lấy link ISO Microsoft mới tại thời điểm chạy. Nó độc lập với luồng [ISO riêng qua JSON](../custom-iso/).

## Trước khi chạy

- Dùng fork/repository mà bạn có quyền chạy Actions; bật Actions nếu cần.
- Có quyền sử dụng Windows và đủ thời gian/dung lượng artifact theo giới hạn tài khoản.
- Chọn phiên bản thực tế cho nhãn; workflow không dùng nhãn này để chọn edition. Bộ phân giải Microsoft hiện hỗ trợ **English US**.

## Các bước

1. Vào repository → **Actions** → **Build Tiny11 Standard (SafeLite)** → **Run workflow**.
2. Nhập nhãn `windows_version` phù hợp, ví dụ `25H2`. Để `image_index` là `0` và `image_edition` là `Pro` để chọn theo tên image thật, hoặc điền index đã tự xác minh.
3. Giữ `account_setup` là `classic` trừ khi bạn đang thử nghiệm VM cô lập. Không bật các thiết lập nguy hiểm chỉ để bỏ qua bước cài đặt.
4. Chạy workflow. Đọc **Summary** và log nếu có lỗi. Nếu thành công, tải ISO/checksum từ **Artifacts** của run.

:::note[Artifact là tạm thời]
Artifacts được cấu hình giữ **7 ngày**, không phải hosting lâu dài. Fork này không upload ISO lên SourceForge upstream và chưa chọn nơi phân phối lâu dài.
:::

Luồng Microsoft lấy link có chữ ký mới bên trong runner và che phần truy vấn. Đừng công khai hay commit các link có token. [Kiểm thử ISO](../kiem-thu/) trước khi dùng.

## Nếu gặp lỗi

- **Không tìm được Pro:** image nguồn có thể đặt tên khác. Kiểm tra danh sách thực tế; dùng index đã xác minh nếu phù hợp.
- **Link Microsoft thất bại:** kiểm tra Summary/log và khả năng phân giải nguồn ở khu vực/tài khoản của bạn; không dùng link thay thế không rõ nguồn gốc.
- **Không có artifact:** xác nhận run đã thành công; artifact đã hết hạn có thể không còn tải được.
