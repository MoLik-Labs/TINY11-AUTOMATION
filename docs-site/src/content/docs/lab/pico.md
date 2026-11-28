---
title: Pico-style experiment
description: Tích hợp thủ công với recipe CD700 của NTDEV.
---

Đây là tích hợp với Tiny11 Builder **0.2.0** của NTDEV và recipe `cd700-custom.json`, không phải bản Pico11 chính thức hay bản tái hiện đầy đủ. Mục tiêu 700 MB và khả năng boot **không được bảo đảm**.

:::danger[Chỉ VM/lab cô lập]
Recipe cực đoan có thể loại bỏ bảo mật, servicing, WinRE, hỗ trợ 32-bit, driver in và các thành phần khác. Recipe có tùy chọn bypass phần cứng: hãy kiểm tra và bỏ chọn nếu bạn không chủ động cần thử nghiệm đó.
:::

Trên Windows, trong PowerShell từ thư mục repository:

```powershell
.\scripts\get-pico-builder.ps1 -Architecture x64 -Destination "$env:USERPROFILE\Tiny11Builder-0.2.0"
```

Thư mục đích phải chưa tồn tại. Script tải archive release từ upstream, kiểm tra SHA-256 đã pin rồi giải nén; **không tự chạy builder hoặc chấp thuận các cảnh báo**. Mở Tiny11 Builder, chọn Custom, nạp recipe từ thư mục `recipes` trong bản giải nén và xem kỹ các lựa chọn. Xem [PICO.md](https://github.com/MoLik-Labs/TINY11-AUTOMATION/blob/main/PICO.md) để biết chi tiết và giới hạn.

Chưa có kết quả build ISO hoặc cài VM được xác nhận ở đây.
