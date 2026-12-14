---
title: /stopsound
---

# /stopsound

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Dừng âm thanh đang phát đối với Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/stopsound <player: SELECTION> [sound: ID]
```

- `<player: SELECTION>` là Player sẽ bị dừng âm thanh
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
- `[sound: ID]` là mã âm thanh cần dừng, ví dụ `music.game`
  - Bỏ qua thì dừng toàn bộ âm thanh đang phát đối với Player đó

### Ví dụ

```mccommand
/stopsound @s
```

Dừng mọi âm thanh đang phát với bạn.

```mccommand
/stopsound @a mob.enderdragon.growl
```

Dừng âm thanh tiếng gầm của Ender Dragon (nếu đang phát) đối với mọi Player.

```mccommand
/stopsound Steve music.game
```

Dừng nhạc nền `music.game` đang phát với Player tên `Steve`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh chỉ dừng các âm thanh đang phát tại thời điểm chạy lệnh, không tắt vĩnh viễn âm thanh về sau.
- Mã âm thanh viết bằng ID tiếng Anh (giống ID dùng trong `/playsound`), không dùng tên tiếng Việt.
- Chỉ áp dụng cho Player, không dùng được cho các Entity khác.
