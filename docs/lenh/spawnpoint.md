---
title: /spawnpoint
---

# /spawnpoint

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Đặt điểm hồi sinh cho Player.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/spawnpoint [player: SELECTION] [spawnPos: POSITION_FLOAT]
```

- `[player: SELECTION]` là Player được đặt điểm hồi sinh
  - Có thể là tên Player hoặc bộ chọn như `@s`, `@a`
  - Bỏ qua thì mặc định là Player chạy lệnh
- `[spawnPos: POSITION_FLOAT]` là tọa độ `x y z` của điểm hồi sinh
  - Có thể dùng tọa độ tuyệt đối (ví dụ `100 64 -50`) hoặc tọa độ tương đối `~` (ví dụ `~ ~ ~`)
  - Bỏ qua thì lấy vị trí hiện tại của Player (CẦN KIỂM TRA)

### Ví dụ

```mccommand
/spawnpoint
```

Đặt điểm hồi sinh của bạn tại vị trí bạn đang đứng.

```mccommand
/spawnpoint @a 0 70 0
```

Đặt điểm hồi sinh của mọi Player tại tọa độ `0 70 0`.

```mccommand
/spawnpoint @a ~ ~ ~
```

Đặt điểm hồi sinh của mọi Player tại vị trí nơi chạy lệnh (ví dụ vị trí của bạn hoặc của Command Block).

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Tọa độ tương đối `~` tính từ nơi chạy lệnh, không tính từ vị trí của từng Player mục tiêu.
- Lệnh này chỉ đổi điểm hồi sinh của Player được chọn, không đổi điểm hồi sinh mặc định của cả World (muốn đổi cho cả World thì dùng `/setworldspawn`).
- Điểm hồi sinh đặt bằng lệnh sẽ bị ghi đè nếu Player đặt lại điểm hồi sinh bằng giường hoặc Respawn Anchor (CẦN KIỂM TRA).
