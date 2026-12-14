---
title: /xp
---

# /xp

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thêm hoặc trừ điểm kinh nghiệm (XP) và cấp độ kinh nghiệm của Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/xp <amount: INT> [player: SELECTION]
/xp <amount: postfix_l> [player: SELECTION]
```

- `<amount: INT>` là số điểm kinh nghiệm muốn thêm
- `<amount: postfix_l>` là số cấp độ kinh nghiệm muốn thêm hoặc trừ, viết kèm chữ `L` (hoặc `l`) ngay sau số, ví dụ `5L`, `-3L`
- `[player: SELECTION]` là Player mục tiêu
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@p`
  - Bỏ qua thì mặc định áp dụng cho Player đang chạy Command

### Ví dụ

```mccommand
/xp 100
```

Bạn nhận thêm 100 điểm kinh nghiệm.

```mccommand
/xp 5L @a
```

Mọi Player nhận thêm 5 cấp độ kinh nghiệm.

```mccommand
/xp -3L @s
```

Trừ 3 cấp độ kinh nghiệm của bạn.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Khi dùng trong Command Block, cần chỉ rõ `[player: SELECTION]` (ví dụ `@p` hoặc `@a`).
- Dùng số âm kèm `L` (như `-5L`) để trừ cấp độ; cấp độ không giảm xuống dưới 0. Trừ điểm kinh nghiệm bằng số âm không có `L` không hoạt động trong Bedrock (CẦN KIỂM TRA).
- Đặt lệnh với `@a` trong Repeat Command Block sẽ cộng hoặc trừ kinh nghiệm mỗi tick.
