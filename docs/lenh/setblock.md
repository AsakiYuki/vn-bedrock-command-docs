---
title: /setblock
---

# /setblock

> Áp dụng cho Minecraft Bedrock 1.26.70.3. Cú pháp lấy từ dữ liệu lệnh chính thức của Mojang (bedrock-samples). Các ví dụ chưa được thử trong game.

## Công dụng

Thay đổi một Block tại tọa độ chỉ định thành một Block khác.

## Đối tượng có thể dùng Command

- Player có OP
- Command Block
- NPC
- Function và `/execute` (chạy với quyền của nơi gọi nó)
- Addon (script)

## Cú pháp

```mccommand
/setblock <position: POSITION> <tileName: BLOCK> <blockStates: BLOCK_STATE_ARRAY> [oldBlockHandling: SETBLOCKMODE]
/setblock <position: POSITION> <tileName: BLOCK> [oldBlockHandling: SETBLOCKMODE]
```

- `<position: POSITION>` là tọa độ `x y z` của Block cần thay đổi
  - Có thể dùng tọa độ tuyệt đối (như `10 64 20`), tọa độ tương đối `~` (tính từ vị trí chạy lệnh), hoặc tọa độ cục bộ `^`
- `<tileName: BLOCK>` là ID của Block mới cần đặt, ví dụ `stone`, `diamond_block`
  - Có thể viết `minecraft:stone`, bỏ `minecraft:` cũng được
- `<blockStates: BLOCK_STATE_ARRAY>` là trạng thái của Block viết trong ngoặc vuông `[]`, ví dụ `["pillar_axis"="x"]`
  - Dùng khi cần đặt Block có hướng, trạng thái đóng/mở, hoặc biến thể trạng thái cụ thể
- `[oldBlockHandling: SETBLOCKMODE]` là cách xử lý Block cũ tại vị trí đó
  - `replace`: thay thế trực tiếp Block cũ bằng Block mới (mặc định nếu bỏ qua)
  - `destroy`: phá vỡ Block cũ (rơi vật phẩm và phát hiệu ứng như khi bị đào) rồi đặt Block mới
  - `keep`: chỉ đặt Block mới nếu vị trí đó đang là không khí (`air`)

### Ví dụ

```mccommand
/setblock ~ ~-1 ~ diamond_block
```

Đặt một Khối kim cương ngay bên dưới vị trí chạy lệnh 1 ô, thay thế Block cũ nếu có.

```mccommand
/setblock 10 64 20 air destroy
```

Phá hủy Block tại tọa độ `10 64 20` (rơi vật phẩm nếu Block đó có rơi) và thay bằng không khí.

```mccommand
/setblock ~ ~2 ~ glass keep
```

Đặt một Block Kính cao hơn vị trí chạy lệnh 2 ô, nhưng chỉ đặt khi ô đó đang là không khí (`air`).

```mccommand
/setblock ~ ~-1 ~ oak_log ["pillar_axis"="x"] replace
```

Đặt một Khúc gỗ sồi nằm ngang theo trục X ngay bên dưới vị trí chạy lệnh 1 ô, thay thế Block cũ.

## Lưu ý

- Cần bật Cheats trong World. Lệnh này đòi quyền OP.
- Tọa độ cần đặt Block phải nằm trong vùng đã được tải (loaded chunk), nếu không lệnh sẽ thất bại.
- Tọa độ tương đối `~` luôn tính từ vị trí chạy lệnh (vị trí của Player, Command Block, hoặc nơi `/execute` đang đặt).
- Tên Block viết bằng ID tiếng Anh, không dùng tên tiếng Việt.
