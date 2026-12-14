---
title: /setworldspawn
---

# /setworldspawn

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Đặt điểm hồi sinh mặc định của World.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/setworldspawn [spawnPoint: POSITION_FLOAT]
```

- `[spawnPoint: POSITION_FLOAT]` là tọa độ `x y z` của điểm hồi sinh mới
  - Bỏ qua thì mặc định lấy vị trí hiện tại của nơi chạy lệnh
  - Có thể dùng tọa độ tương đối `~` (tính từ nơi chạy lệnh)

### Ví dụ

```mccommand
/setworldspawn
```

Đặt điểm hồi sinh của World ngay tại vị trí hiện tại của nơi chạy lệnh.

```mccommand
/setworldspawn 0 64 0
```

Đặt điểm hồi sinh của World tại tọa độ `0 64 0`.

```mccommand
/setworldspawn ~ ~5 ~
```

Đặt điểm hồi sinh của World cao hơn 5 Block so với vị trí nơi chạy lệnh.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Lệnh này chỉ đổi điểm hồi sinh chung của World, không đổi điểm hồi sinh riêng của từng Player (đặt bằng giường hoặc `/spawnpoint`).
- Player mới vào World, hoặc Player chết khi không có điểm hồi sinh riêng hợp lệ, sẽ xuất hiện quanh điểm hồi sinh của World.
- Chỉ có tác dụng khi đặt ở Overworld (CẦN KIỂM TRA).
