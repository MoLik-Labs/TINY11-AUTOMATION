---
title: Kiểm thử trước khi sử dụng
description: Checklist thực tế trước khi cân nhắc cài ISO trên máy thật.
---

:::danger[Sao lưu trước]
Đừng ghi đè dữ liệu quan trọng bằng một image chưa xác minh. Duy trì backup đã kiểm tra và phương tiện phục hồi trước khi thử trên thiết bị thật.
:::

## Trong VM có thể bỏ đi

- Kiểm tra metadata, edition, architecture, Windows build và checksum của output.
- Cài đặt và khởi động lần đầu; quan sát lỗi Setup, OOBE và đăng nhập.
- Kiểm tra Windows Update, Defender và WinRE với Standard.
- Lưu log, số build, cấu hình VM và kết quả để tái hiện.

## Trên phần cứng đại diện với Standard

- Kiểm tra driver trong Device Manager; thử Wi-Fi, Bluetooth, âm thanh, sleep/resume và ứng dụng cần dùng.
- Thử máy in USB/mạng và Print Spooler; xác nhận driver phù hợp.
- Xác nhận Update, Defender, Store, Edge/WebView2 và phục hồi. Với WinRE, kiểm tra `reagentc /info` và quy trình khôi phục.
- Chỉ xem là phù hợp cho thiết bị cụ thể sau khi các bước liên quan đều đạt.

## Đo lường có kiểm soát

Nếu cần so sánh thời gian boot, RAM hoặc CPU, dùng cùng phần cứng/VM, cùng Windows build/edition và cùng điều kiện sau khi update ổn định. Lặp lại phép đo; không suy ra hiệu năng từ dung lượng ISO.
