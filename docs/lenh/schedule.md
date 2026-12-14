---
title: /schedule
---

# /schedule

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Hẹn lịch chạy một Function sau một khoảng thời gian nhất định, hoặc khi một khu vực trong World được tải (loaded). Có thể dùng để hủy các lịch đã hẹn trước đó.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/schedule delay add <function: PATHCOMMAND> <time: INT> [DelayMode: DELAYMODE]
/schedule delay add <function: PATHCOMMAND> <time: postfix_s> [DelayMode: DELAYMODE]
/schedule clear <function: PATHCOMMAND>
/schedule on_area_loaded add <from: POSITION> <to: POSITION> <function: PATHCOMMAND>
/schedule on_area_loaded add tickingarea <name: ID> <function: PATHCOMMAND>
/schedule on_area_loaded clear function <function: PATHCOMMAND>
```

Ngoài ra còn một số dạng ít dùng hơn.

- `<function: PATHCOMMAND>` là đường dẫn tới Function cần hẹn chạy hoặc hủy lịch
  - Không ghi đuôi `.mcfunction`
- `<time: INT>` là thời gian chờ trước khi chạy Function, tính theo số tick (20 tick = 1 giây)
- `<time: postfix_s>` là thời gian chờ tính theo giây, viết kèm chữ `s` ở cuối (ví dụ `10s`)
- `[DelayMode: DELAYMODE]` là chế độ xử lý khi Function đó đã có lịch hẹn từ trước
  - `replace`: thay thế lịch hẹn cũ bằng lịch mới
  - `append`: thêm lịch hẹn mới, giữ nguyên các lịch cũ
  - Bỏ qua thì mặc định là `replace` (CẦN KIỂM TRA)
- `<from: POSITION>` là tọa độ góc thứ nhất của khu vực cần theo dõi
- `<to: POSITION>` là tọa độ góc đối diện của khu vực cần theo dõi
- `<name: ID>` là tên của `tickingarea` cần theo dõi

### Ví dụ

```mccommand
/schedule delay add my_pack/start_game 100
```

Hẹn chạy Function `my_pack/start_game` sau 100 tick (5 giây).

```mccommand
/schedule delay add my_pack/spawn_wave 10s append
```

Thêm một lịch chạy Function `my_pack/spawn_wave` sau 10 giây mà không ghi đè lịch đã hẹn trước đó của Function này.

```mccommand
/schedule on_area_loaded add 0 0 0 50 100 50 my_pack/setup_arena
```

Chạy Function `my_pack/setup_arena` khi khu vực từ tọa độ `0 0 0` đến `50 100 50` được tải trong World.

```mccommand
/schedule clear my_pack/spawn_wave
```

Hủy các lịch hẹn đang chờ của Function `my_pack/spawn_wave`.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh `/schedule` chỉ chạy được Function (tạo qua Addon / behavior pack), không hẹn chạy trực tiếp từng Command rời lẻ.
- Nếu dùng tọa độ tương đối `~` trong `<from: POSITION>` hoặc `<to: POSITION>`, tọa độ được tính từ vị trí nơi chạy Command.
- Khi khu vực trong `on_area_loaded` đã được tải sẵn từ trước, Function sẽ được chạy ngay sau đó thay vì chờ tải lại (CẦN KIỂM TRA).
