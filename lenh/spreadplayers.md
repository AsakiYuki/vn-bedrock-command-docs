---
title: /spreadplayers
---

# /spreadplayers

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Dịch chuyển các Entity đến các vị trí ngẫu nhiên trên mặt đất trong một khu vực nhất định.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/spreadplayers <x: RVAL> <z: RVAL> <spreadDistance: VAL> <maxRange: VAL> <victim: SELECTION> [maxHeight: RVAL]
```

- `<x: RVAL>` là tọa độ X của điểm trung tâm vùng dịch chuyển
  - Có thể dùng tọa độ tương đối `~` (tính từ nơi chạy lệnh)
- `<z: RVAL>` là tọa độ Z của điểm trung tâm vùng dịch chuyển
  - Có thể dùng tọa độ tương đối `~` (tính từ nơi chạy lệnh)
- `<spreadDistance: VAL>` là khoảng cách tối thiểu giữa các Entity sau khi dịch chuyển
- `<maxRange: VAL>` là phạm vi tối đa tính từ điểm trung tâm (`x`, `z`) theo mỗi trục X và Z
  - Giá trị này phải lớn hơn `<spreadDistance: VAL>` (CẦN KIỂM TRA)
- `<victim: SELECTION>` là các mục tiêu bị dịch chuyển
  - Có thể là tên Player hoặc bộ chọn như `@a`, `@e`, `@s`
- `[maxHeight: RVAL]` là độ cao Y tối đa để đặt Entity
  - Có thể dùng `~` (tính từ nơi chạy lệnh)
  - Bỏ qua thì game tự đặt Entity lên Block cao nhất hợp lệ trong cột tọa độ đó (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/spreadplayers 0 0 10 50 @a
```

Dịch chuyển ngẫu nhiên mọi Player vào vùng quanh tọa độ `X = 0, Z = 0` trong phạm vi 50 Block mỗi chiều, các Player cách nhau ít nhất 10 Block.

```mccommand
/spreadplayers ~ ~ 5 20 @e[type=sheep]
```

Dịch chuyển ngẫu nhiên mọi con cừu vào vùng quanh vị trí chạy lệnh trong phạm vi 20 Block mỗi chiều, các con cừu cách nhau ít nhất 5 Block.

```mccommand
/spreadplayers 100 100 10 30 @a 80
```

Dịch chuyển ngẫu nhiên mọi Player quanh tọa độ `X = 100, Z = 100` trong phạm vi 30 Block mỗi chiều, cách nhau ít nhất 10 Block, tại độ cao Y không vượt quá 80.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Dấu `~` trong `<x: RVAL>`, `<z: RVAL>` và `[maxHeight: RVAL]` luôn tính từ vị trí chạy lệnh, không tính từ từng mục tiêu.
- Lệnh sẽ tránh đặt Entity lên chất lỏng như nước hoặc dung nham; nếu không đủ chỗ trống thỏa điều kiện `<spreadDistance: VAL>` trong `<maxRange: VAL>`, lệnh có thể thất bại (CẦN KIỂM TRA).
- Hữu ích khi làm map sinh tồn hoặc minigame cần chia đều Player ra nhiều vị trí khác nhau khi bắt đầu trận.
