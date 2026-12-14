---
title: /daylock (/alwaysday)
---

# /daylock (/alwaysday)

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Khóa hoặc mở khóa chu kỳ ngày đêm trong World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/daylock [lock: BOOLEAN]
```

- `[lock: BOOLEAN]` là trạng thái khóa chu kỳ ngày đêm
  - Nhận giá trị `true` (khóa chu kỳ ngày đêm) hoặc `false` (mở khóa để thời gian trôi bình thường)
  - Bỏ qua thì mặc định là `true` (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/daylock true
```

Khóa chu kỳ ngày đêm trong World.

```mccommand
/daylock false
```

Mở khóa chu kỳ ngày đêm, thời gian tiếp tục trôi bình thường.

```mccommand
/alwaysday true
```

Khóa chu kỳ ngày đêm bằng tên thay thế `/alwaysday`, cho kết quả giống `/daylock true`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- `/alwaysday` là tên khác (alias) của `/daylock`, có thể dùng thay thế cho nhau với cùng cú pháp.
- Khi khóa chu kỳ ngày đêm, lệnh có thể tự chỉnh thời gian về ban ngày hoặc tắt gamerule `dodaylightcycle` trong World (CẦN KIỂM TRA).
