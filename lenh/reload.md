---
title: /reload
---

# /reload

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Tải lại toàn bộ file Function và script từ tất cả behavior pack đang dùng trong World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/reload
```

Lệnh này không có tham số.

### Ví dụ

```mccommand
/reload
```

Tải lại tất cả file Function và script từ các behavior pack trong World.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh chỉ tải lại file Function và script trong behavior pack, không tải lại resource pack hay các file định nghĩa khác như Block, Entity.
- Rất tiện cho người làm map hoặc Addon khi chỉnh sửa Function hoặc script mà không cần thoát ra vào lại World.
- Không nên đặt `/reload` trong Repeat Command Block vì lệnh sẽ chạy liên tục mỗi tick.
