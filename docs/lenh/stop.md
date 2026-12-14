---
title: /stop
---

# /stop

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Dừng server (dành cho dedicated server).

## Đối tượng có thể dùng Command

- Đối tượng có quyền `permission_level 4` theo dữ liệu của Mojang (thường dành cho chủ/host server)

## Cú pháp

```mccommand
/stop
```

Lệnh này không có tham số.

### Ví dụ

```mccommand
/stop
```

Dừng server đang chạy.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền cao hơn OP (`permission_level 4` theo dữ liệu của Mojang, thường dành cho chủ/host server).
- Lệnh dành cho dedicated server; mọi Player đang ở trong World sẽ bị ngắt kết nối khi server dừng.
- Server sẽ lưu World trước khi tắt hoàn toàn (CẦN KIỂM TRA).
