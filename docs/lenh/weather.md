---
title: /weather
---

# /weather

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thay đổi hoặc kiểm tra thời tiết hiện tại trong World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/weather <type: WEATHERTYPE> [duration: INT]
/weather query
```

- `<type: WEATHERTYPE>` là kiểu thời tiết muốn đặt
  - `clear`: trời quang (hết mưa, hết giông)
  - `rain`: trời mưa (hoặc tuyết rơi ở các quần xã lạnh)
  - `thunder`: mưa giông kèm sấm sét
- `[duration: INT]` là thời lượng duy trì kiểu thời tiết đó
  - Đơn vị của số này (tick hay giây) và giá trị mặc định (CẦN KIỂM TRA)
- `query` là tùy chọn để kiểm tra trạng thái thời tiết hiện tại của World

### Ví dụ

```mccommand
/weather clear
```

Chuyển thời tiết trong World sang trời quang, dừng mưa hoặc giông.

```mccommand
/weather thunder
```

Chuyển thời tiết sang mưa giông kèm sấm sét.

```mccommand
/weather query
```

Hiển thị trạng thái thời tiết hiện tại của World.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Ở quần xã lạnh, `rain` và `thunder` hiển thị thành tuyết rơi thay vì mưa; ở quần xã khô hạn (như sa mạc), bầu trời tối lại nhưng không có hạt mưa rơi.
- Nếu muốn giữ cố định thời tiết mà không để World tự đổi sau khi hết thời lượng, hãy tắt chu kỳ thời tiết bằng `/gamerule doweathercycle false`.
