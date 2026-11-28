---
title: Build cục bộ trên Windows
description: Dùng PowerShell với ISO do bạn cung cấp.
---

Cần Windows với các cmdlet phục vụ image, PowerShell chạy bằng quyền quản trị, ISO Windows hợp lệ đã mount và đủ dung lượng scratch (khuyến nghị từ 30 GB). Thay `E` bằng ký tự ổ ISO thực tế.

## Kiểm tra edition

```powershell
# Dùng install.esd nếu nguồn không có install.wim
Get-WindowsImage -ImagePath 'E:\sources\install.wim' |
  Select-Object ImageIndex, ImageName
```

## Tạo bản Standard

```powershell
.\scripts\tiny11maker-headless.ps1 -ISO E -INDEX 0 -Edition Pro
```

`INDEX 0` chọn theo tên image thực tế. Nếu tên Pro không khớp, builder dừng thay vì đoán. Dùng index cụ thể chỉ sau khi đã kiểm tra metadata. File output chứa một image ở index cuối là 1, khác với index nguồn nếu ISO có nhiều edition.

:::caution[Trước khi dùng thật]
ISO tạo ra vẫn cần [kiểm thử trong VM và trên phần cứng](../kiem-thu/). Không dùng Core/Nano thay Standard khi cần in ấn hoặc khả năng phục hồi.
:::

Xem [README trong repository](https://github.com/MoLik-Labs/TINY11-AUTOMATION/blob/main/README.md) để biết tùy chọn mới nhất và cách khắc phục lỗi.
