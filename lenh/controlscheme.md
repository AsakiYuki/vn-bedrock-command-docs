---
title: /controlscheme
---

# /controlscheme

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Đặt hoặc xóa kiểu điều khiển di chuyển (control scheme) cho Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/controlscheme <players: SELECTION> set <control scheme: CONTROLSCHEME>
/controlscheme <players: SELECTION> clear
```

- `<players: SELECTION>` là Player bị áp dụng
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
- `set` là đặt kiểu điều khiển mới cho Player
- `<control scheme: CONTROLSCHEME>` là kiểu điều khiển muốn đặt, gồm 5 giá trị:
  - `camera_relative_strafe`: di chuyển theo hướng camera, Player đi ngang (strafe) theo hướng camera (CẦN KIỂM TRA)
  - `camera_relative`: di chuyển theo hướng camera, Player quay mặt theo hướng di chuyển (CẦN KIỂM TRA)
  - `player_relative_strafe`: di chuyển theo hướng Player đang nhìn, giữ chế độ đi ngang (strafe) (CẦN KIỂM TRA)
  - `player_relative`: di chuyển theo hướng Player đang nhìn (CẦN KIỂM TRA)
  - `locked_player_relative_strafe`: khóa kiểu điều khiển đi ngang (strafe) theo hướng Player đang nhìn (CẦN KIỂM TRA)
- `clear` là xóa kiểu điều khiển đã đặt và trả về kiểu điều khiển mặc định

### Ví dụ

```mccommand
/controlscheme @s set camera_relative
```

Đặt kiểu điều khiển của bạn sang `camera_relative`.

```mccommand
/controlscheme @a set locked_player_relative_strafe
```

Đặt kiểu điều khiển của mọi Player sang `locked_player_relative_strafe`.

```mccommand
/controlscheme @a clear
```

Xóa kiểu điều khiển đã đặt của mọi Player, trả về mặc định.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh này thường dùng chung với `/camera` khi làm map có góc nhìn tùy chỉnh. Một số kiểu điều khiển có thể chỉ có tác dụng hoặc hoạt động khác nhau tùy vào camera preset đang dùng (CẦN KIỂM TRA).
- Nếu không chạy `clear` sau khi đổi xong góc nhìn, kiểu điều khiển đã đặt có thể vẫn giữ nguyên cho đến khi đổi lại hoặc Player thoát World (CẦN KIỂM TRA).
