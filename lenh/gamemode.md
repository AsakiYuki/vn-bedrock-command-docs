---
title: /gamemode
---

# /gamemode

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Đổi chế độ chơi của Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/gamemode <gameMode: GAMEMODE> [player: SELECTION]
/gamemode <gameMode: INT> [player: SELECTION]
```

- `<gameMode: GAMEMODE>` là tên hoặc ký hiệu viết tắt của chế độ chơi
  - `survival` hoặc `s`: chế độ Sinh tồn
  - `creative` hoặc `c`: chế độ Sáng tạo
  - `adventure` hoặc `a`: chế độ Phiêu lưu
  - `spectator`: chế độ Khán giả
  - `default` hoặc `d`: chế độ chơi mặc định của World
- `<gameMode: INT>` là mã số nguyên của chế độ chơi
  - `0` là Survival, `1` là Creative, `2` là Adventure, `5` là Default, `6` là Spectator (CẦN KIỂM TRA)
- `[player: SELECTION]` là Player cần đổi chế độ chơi
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@p`
  - Bỏ qua thì mặc định áp dụng cho Player đang chạy Command

### Ví dụ

```mccommand
/gamemode creative
```

Chuyển bạn sang chế độ Sáng tạo.

```mccommand
/gamemode a @a
```

Chuyển mọi Player sang chế độ Phiêu lưu.

```mccommand
/gamemode 0 @p
```

Chuyển Player gần nhất sang chế độ Sinh tồn.

```mccommand
/gamemode default @s
```

Chuyển bạn về chế độ chơi mặc định của World.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Command này chỉ áp dụng cho Player, không dùng được cho Entity khác.
- Khi chạy trong Command Block, cần chỉ rõ `[player: SELECTION]` vì Command Block không phải là Player.
- Dùng `default` hoặc `d` sẽ đưa Player về chế độ mặc định đã cài đặt của World.
