---
title: /inputpermission
---

# /inputpermission

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Bật, tắt hoặc kiểm tra quyền điều khiển (input) của Player lên nhân vật, chẳng hạn như di chuyển, xoay camera, nhảy hoặc ngồi (sneak). Thường dùng khi làm cutscene, minigame hoặc khóa thao tác của Player trong map.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/inputpermission set <targets: SELECTION> <permission: PERMISSION> <state: STATE>
/inputpermission query <targets: SELECTION> <permission: PERMISSION> [state: STATE]
```

- `set` là chế độ bật hoặc tắt quyền điều khiển cho mục tiêu
- `query` là chế độ kiểm tra trạng thái quyền điều khiển hiện tại của mục tiêu
- `<targets: SELECTION>` là Player mục tiêu
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`, `@p`
- `<permission: PERMISSION>` là loại thao tác điều khiển muốn chỉnh hoặc kiểm tra
  - `camera`: xoay góc nhìn
  - `movement`: toàn bộ thao tác di chuyển
  - `lateral_movement`: di chuyển ngang theo bốn hướng (tiến, lùi, trái, phải)
  - `jump`: nhảy
  - `sneak`: ngồi (sneak)
  - `mount`: leo lên Entity (như ngựa, thuyền, xe mỏ)
  - `dismount`: xuống khỏi Entity đang cưỡi
  - `move_forward`: đi tới
  - `move_backward`: đi lùi
  - `move_left`: đi sang trái
  - `move_right`: đi sang phải
- `<state: STATE>` (hoặc `[state: STATE]` ở dạng `query`) là trạng thái của quyền điều khiển
  - `enabled`: bật (cho phép Player thao tác)
  - `disabled`: tắt (chặn thao tác của Player)
  - Khi dùng `query`, nếu điền `[state: STATE]` thì lệnh sẽ kiểm tra những Player đang ở trạng thái đó; nếu bỏ qua thì lệnh trả về trạng thái hiện tại của mục tiêu (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/inputpermission set @a movement disabled
```

Chặn thao tác di chuyển của mọi Player.

```mccommand
/inputpermission set @s camera disabled
```

Khóa góc nhìn của chính bạn, không thể xoay camera.

```mccommand
/inputpermission set @a movement enabled
```

Bật lại thao tác di chuyển cho mọi Player.

```mccommand
/inputpermission query @a jump disabled
```

Kiểm tra xem có bao nhiêu Player đang bị tắt thao tác nhảy.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Nhớ bật lại trạng thái `enabled` sau khi kết thúc cutscene hoặc sự kiện để tránh làm Player bị kẹt không thể di chuyển hay xoay góc nhìn.
- Tắt `movement` sẽ khóa toàn bộ di chuyển; nếu chỉ muốn khóa đi lại mà vẫn cho nhảy hoặc ngồi, hãy dùng `lateral_movement` hoặc từng hướng riêng lẻ (`move_forward`, `move_backward`, `move_left`, `move_right`) (CẦN KIỂM TRA).
- Trạng thái quyền điều khiển của Player có thể được đặt lại khi Player thoát ra vào lại World (CẦN KIỂM TRA).
